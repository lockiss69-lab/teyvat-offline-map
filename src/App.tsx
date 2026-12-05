import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Database,
  Filter,
  MapPinPlus,
  Search,
  WifiOff,
  X
} from 'lucide-react';
import { AddPinModal } from './components/AddPinModal';
import { BackupModal } from './components/BackupModal';
import { FilterDrawer } from './components/FilterDrawer';
import { MapCanvas } from './components/MapCanvas';
import { PinDetailModal } from './components/PinDetailModal';
import { ProgressModal } from './components/ProgressModal';
import { CATEGORIES } from './data/categories';
import { INITIAL_PINS } from './data/initialPins';
import { REGIONS } from './data/regions';
import { CategoryId, MapPin, RegionId, UserMapState } from './types';
import {
  DEFAULT_USER_STATE,
  loadUserState,
  saveUserState
} from './utils/storage';

const ALL_CATEGORY_IDS = CATEGORIES.map((c) => c.id);

export function App() {
  const [userState, setUserState] = useState<UserMapState>(DEFAULT_USER_STATE);
  const [hydrated, setHydrated] = useState(false);

  const [activeCategories, setActiveCategories] = useState<Set<CategoryId>>(
    () => new Set(ALL_CATEGORY_IDS)
  );
  const [activeRegionFilter, setActiveRegionFilter] = useState<RegionId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideFound, setHideFound] = useState(false);
  const [customOnly, setCustomOnly] = useState(false);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isProgressOpen, setIsProgressOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [pendingCoords, setPendingCoords] = useState<{ x: number; y: number } | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [focusRequest, setFocusRequest] = useState<{
    x: number;
    y: number;
    zoom: number;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    loadUserState().then((loaded) => {
      setUserState(loaded);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated) {
      void saveUserState(userState);
    }
  }, [userState, hydrated]);

  const allPins = useMemo(
    () => [...INITIAL_PINS, ...userState.customPins],
    [userState.customPins]
  );

  const foundSet = useMemo(
    () => new Set(userState.foundIds),
    [userState.foundIds]
  );

  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPins.filter((pin) => {
      if (!activeCategories.has(pin.category)) return false;
      if (activeRegionFilter !== 'all' && pin.region !== activeRegionFilter) return false;
      if (hideFound && foundSet.has(pin.id)) return false;
      if (customOnly && !pin.isCustom) return false;
      if (q) {
        const match =
          pin.title.toLowerCase().includes(q) ||
          pin.description.toLowerCase().includes(q) ||
          pin.region.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [allPins, activeCategories, activeRegionFilter, hideFound, customOnly, foundSet, searchQuery]);

  const selectedPin = useMemo(
    () => allPins.find((p) => p.id === selectedPinId) ?? null,
    [allPins, selectedPinId]
  );

  const toggleCategory = (id: CategoryId) => {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectChestsOnly = () => {
    setActiveCategories(
      new Set(CATEGORIES.filter((c) => c.group === 'chests').map((c) => c.id))
    );
  };

  const toggleFound = (id: string) => {
    setUserState((prev) => {
      const exists = prev.foundIds.includes(id);
      return {
        ...prev,
        foundIds: exists
          ? prev.foundIds.filter((x) => x !== id)
          : [...prev.foundIds, id]
      };
    });
  };

  const saveNote = (id: string, note: string) => {
    setUserState((prev) => ({
      ...prev,
      pinNotes: {
        ...prev.pinNotes,
        [id]: note
      }
    }));
  };

  const addExtraImage = (id: string, dataUrl: string) => {
    setUserState((prev) => ({
      ...prev,
      pinExtraImages: {
        ...prev.pinExtraImages,
        [id]: [...(prev.pinExtraImages[id] ?? []), dataUrl]
      }
    }));
  };

  const removeExtraImage = (id: string, index: number) => {
    setUserState((prev) => ({
      ...prev,
      pinExtraImages: {
        ...prev.pinExtraImages,
        [id]: (prev.pinExtraImages[id] ?? []).filter((_, i) => i !== index)
      }
    }));
  };

  const createCustomPin = (pin: MapPin) => {
    setUserState((prev) => ({
      ...prev,
      customPins: [...prev.customPins, pin]
    }));
    setPendingCoords(null);
    setIsAddMode(false);
    setSelectedPinId(pin.id);
  };

  const deleteCustomPin = (id: string) => {
    setUserState((prev) => ({
      ...prev,
      customPins: prev.customPins.filter((p) => p.id !== id),
      foundIds: prev.foundIds.filter((fid) => fid !== id)
    }));
    setSelectedPinId(null);
  };

  const handleImportState = (incoming: UserMapState, mode: 'merge' | 'replace') => {
    if (mode === 'replace') {
      setUserState(incoming);
      return;
    }
    setUserState((prev) => {
      const mergedFound = Array.from(new Set([...prev.foundIds, ...incoming.foundIds]));
      const existingCustomIds = new Set(prev.customPins.map((p) => p.id));
      const mergedCustom = [
        ...prev.customPins,
        ...incoming.customPins.filter((p) => !existingCustomIds.has(p.id))
      ];
      const mergedImages = { ...prev.pinExtraImages };
      for (const [k, imgs] of Object.entries(incoming.pinExtraImages)) {
        mergedImages[k] = Array.from(new Set([...(mergedImages[k] ?? []), ...imgs]));
      }
      return {
        foundIds: mergedFound,
        customPins: mergedCustom,
        pinNotes: { ...prev.pinNotes, ...incoming.pinNotes },
        pinExtraImages: mergedImages
      };
    });
  };

  const jumpToRegion = (regionId: RegionId | 'all') => {
    setActiveRegionFilter(regionId);
    if (regionId === 'all') {
      setFocusRequest({ x: 54, y: 48, zoom: 1.0, nonce: Date.now() });
      return;
    }
    const target = REGIONS.find((r) => r.id === regionId);
    if (target) {
      setFocusRequest({
        x: target.centerX,
        y: target.centerY,
        zoom: target.defaultZoom,
        nonce: Date.now()
      });
    }
  };

  const totalFoundCount = allPins.filter((p) => foundSet.has(p.id)).length;

  return (
    <div className="app-shell">
      {/* Top Floating Bar */}
      <header className="top-hud">
        <div className="top-bar-row">
          <div className="brand-pill">
            <span className="offline-dot" title="100% Offline Mode">
              <WifiOff size={13} />
            </span>
            <div>
              <h1>Teyvat Map</h1>
              <span>
                {filteredPins.length} pin tampil · {totalFoundCount}/{allPins.length} selesai
              </span>
            </div>
          </div>

          <div className="search-box">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari peti, oculus, puzzle..."
            />
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Region Quick-Jump Strip */}
        <nav className="region-strip" aria-label="Pilih Wilayah">
          <button
            className={`region-chip ${activeRegionFilter === 'all' ? 'active' : ''}`}
            onClick={() => jumpToRegion('all')}
          >
            Semua Wilayah
          </button>
          {REGIONS.map((r) => (
            <button
              key={r.id}
              className={`region-chip ${activeRegionFilter === r.id ? 'active' : ''}`}
              style={{ '--reg-color': r.accentColor } as React.CSSProperties}
              onClick={() => jumpToRegion(r.id)}
            >
              <span className="reg-dot" />
              {r.name}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Interactive Map */}
      <main className="map-stage">
        <MapCanvas
          pins={filteredPins}
          foundSet={foundSet}
          selectedPinId={selectedPinId}
          isAddMode={isAddMode}
          focusRequest={focusRequest}
          onSelectPin={(pin) => setSelectedPinId(pin.id)}
          onPlacePin={(x, y) => setPendingCoords({ x, y })}
        />
      </main>

      {/* Bottom HoYoLAB-style Action Dock */}
      <footer className="bottom-dock">
        <button className="dock-btn" onClick={() => setIsFilterOpen(true)}>
          <Filter size={18} />
          <span>Filter</span>
        </button>

        <button
          className={`dock-btn ${isAddMode ? 'active-gold' : ''}`}
          onClick={() => setIsAddMode((v) => !v)}
        >
          <MapPinPlus size={18} />
          <span>{isAddMode ? 'Batal Pin' : 'Tambah Pin'}</span>
        </button>

        <button className="dock-btn" onClick={() => setIsProgressOpen(true)}>
          <Award size={18} />
          <span>Progres</span>
        </button>

        <button className="dock-btn" onClick={() => setIsBackupOpen(true)}>
          <Database size={18} />
          <span>Backup</span>
        </button>
      </footer>

      {/* Drawers & Modals */}
      <FilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        allPins={allPins}
        foundSet={foundSet}
        activeCategories={activeCategories}
        onToggleCategory={toggleCategory}
        onSelectAll={() => setActiveCategories(new Set(ALL_CATEGORY_IDS))}
        onSelectChestsOnly={selectChestsOnly}
        onClearAll={() => setActiveCategories(new Set())}
        hideFound={hideFound}
        onToggleHideFound={() => setHideFound((v) => !v)}
        customOnly={customOnly}
        onToggleCustomOnly={() => setCustomOnly((v) => !v)}
      />

      <PinDetailModal
        pin={selectedPin}
        isFound={selectedPin ? foundSet.has(selectedPin.id) : false}
        userNote={selectedPin ? userState.pinNotes[selectedPin.id] ?? '' : ''}
        extraImages={selectedPin ? userState.pinExtraImages[selectedPin.id] ?? [] : []}
        onClose={() => setSelectedPinId(null)}
        onToggleFound={toggleFound}
        onSaveNote={saveNote}
        onAddExtraImage={addExtraImage}
        onRemoveExtraImage={removeExtraImage}
        onDeleteCustomPin={deleteCustomPin}
      />

      <AddPinModal
        coords={pendingCoords}
        onClose={() => setPendingCoords(null)}
        onCreatePin={createCustomPin}
      />

      <ProgressModal
        isOpen={isProgressOpen}
        onClose={() => setIsProgressOpen(false)}
        allPins={allPins}
        foundSet={foundSet}
      />

      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        userState={userState}
        onImportState={handleImportState}
        onResetAll={() => setUserState(DEFAULT_USER_STATE)}
      />
    </div>
  );
}

export default App;
