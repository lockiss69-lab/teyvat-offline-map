import React from 'react';
import { CheckSquare, EyeOff, Filter, Layers, Sparkles, Square, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_GROUPS } from '../data/categories';
import { CategoryId, MapPin } from '../types';
import { CategoryGlyph } from './PinIcon';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  allPins: MapPin[];
  foundSet: Set<string>;
  activeCategories: Set<CategoryId>;
  onToggleCategory: (id: CategoryId) => void;
  onSelectAll: () => void;
  onSelectChestsOnly: () => void;
  onClearAll: () => void;
  hideFound: boolean;
  onToggleHideFound: () => void;
  customOnly: boolean;
  onToggleCustomOnly: () => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  allPins,
  foundSet,
  activeCategories,
  onToggleCategory,
  onSelectAll,
  onSelectChestsOnly,
  onClearAll,
  hideFound,
  onToggleHideFound,
  customOnly,
  onToggleCustomOnly
}) => {
  const countsByCategory = React.useMemo(() => {
    const map: Record<string, { total: number; found: number }> = {};
    for (const pin of allPins) {
      if (!map[pin.category]) {
        map[pin.category] = { total: 0, found: 0 };
      }
      map[pin.category].total += 1;
      if (foundSet.has(pin.id)) {
        map[pin.category].found += 1;
      }
    }
    return map;
  }, [allPins, foundSet]);

  return (
    <>
      {isOpen && <div className="drawer-backdrop" onClick={onClose} />}
      <aside className={`filter-drawer ${isOpen ? 'open' : ''}`} aria-label="Filter Peta">
        <div className="drawer-header">
          <div className="drawer-title-row">
            <Filter size={18} className="gold-icon" />
            <h2>Filter Fitur & Peti</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup filter">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-quick-actions">
          <button className="chip-btn" onClick={onSelectAll}>
            <CheckSquare size={14} /> Semua
          </button>
          <button className="chip-btn gold" onClick={onSelectChestsOnly}>
            <Sparkles size={14} /> Hanya Peti
          </button>
          <button className="chip-btn" onClick={onClearAll}>
            <Square size={14} /> Kosongkan
          </button>
        </div>

        <div className="drawer-toggles">
          <button
            className={`toggle-row ${hideFound ? 'active' : ''}`}
            onClick={onToggleHideFound}
          >
            <span className="toggle-label">
              <EyeOff size={15} /> Sembunyikan yang Sudah Ditemukan
            </span>
            <span className={`switch-pill ${hideFound ? 'on' : ''}`} />
          </button>
          <button
            className={`toggle-row ${customOnly ? 'active' : ''}`}
            onClick={onToggleCustomOnly}
          >
            <span className="toggle-label">
              <Layers size={15} /> Hanya Pin Kustom Saya
            </span>
            <span className={`switch-pill ${customOnly ? 'on' : ''}`} />
          </button>
        </div>

        <div className="drawer-scroll">
          {CATEGORY_GROUPS.map((group) => {
            const items = CATEGORIES.filter((c) => c.group === group.id);
            return (
              <section key={group.id} className="filter-group">
                <h3>{group.label}</h3>
                <div className="category-grid">
                  {items.map((cat) => {
                    const active = activeCategories.has(cat.id);
                    const stats = countsByCategory[cat.id] ?? { total: 0, found: 0 };
                    return (
                      <button
                        key={cat.id}
                        className={`category-pill ${active ? 'active' : ''}`}
                        onClick={() => onToggleCategory(cat.id)}
                        style={{ '--cat-color': cat.color } as React.CSSProperties}
                      >
                        <span className="cat-icon-wrap">
                          <CategoryGlyph category={cat.id} size={14} />
                        </span>
                        <span className="cat-meta">
                          <span className="cat-name">{cat.shortLabel}</span>
                          <span className="cat-count">
                            {stats.found}/{stats.total}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </aside>
    </>
  );
};
