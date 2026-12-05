import React from 'react';
import { Award, CheckCircle2, Compass, Gem, Sparkles, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { REGIONS } from '../data/regions';
import { MapPin } from '../types';

interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  allPins: MapPin[];
  foundSet: Set<string>;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  onClose,
  allPins,
  foundSet
}) => {
  if (!isOpen) return null;

  const totalPins = allPins.length;
  const totalFound = allPins.filter((p) => foundSet.has(p.id)).length;
  const overallPct = totalPins > 0 ? Math.round((totalFound / totalPins) * 100) : 0;

  const estimatedPrimos = allPins.reduce((sum, pin) => {
    if (!foundSet.has(pin.id)) return sum;
    return sum + (CATEGORY_MAP[pin.category]?.primogems ?? 0);
  }, 0);

  const chestCategories = CATEGORIES.filter((c) => c.group === 'chests');
  const totalChests = allPins.filter((p) => p.category.startsWith('chest_')).length;
  const foundChests = allPins.filter(
    (p) => p.category.startsWith('chest_') && foundSet.has(p.id)
  ).length;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="dialog-card wide" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <div className="drawer-title-row">
            <Award size={20} className="gold-icon" />
            <h2>Statistik & Progres Eksplorasi</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="stats-hero-grid">
          <div className="stat-card">
            <CheckCircle2 size={18} className="stat-icon teal" />
            <div>
              <span className="stat-val">
                {totalFound} / {totalPins}
              </span>
              <span className="stat-lbl">Total Fitur ({overallPct}%)</span>
            </div>
          </div>

          <div className="stat-card">
            <Sparkles size={18} className="stat-icon gold" />
            <div>
              <span className="stat-val">
                {foundChests} / {totalChests}
              </span>
              <span className="stat-lbl">Peti Ditemukan</span>
            </div>
          </div>

          <div className="stat-card">
            <Gem size={18} className="stat-icon blue" />
            <div>
              <span className="stat-val">{estimatedPrimos}</span>
              <span className="stat-lbl">Estimasi Primogems</span>
            </div>
          </div>
        </div>

        <div className="progress-section">
          <h3>
            <Compass size={15} /> Progres per Wilayah
          </h3>
          <div className="region-progress-list">
            {REGIONS.map((reg) => {
              const regPins = allPins.filter((p) => p.region === reg.id);
              const regFound = regPins.filter((p) => foundSet.has(p.id)).length;
              const pct = regPins.length > 0 ? Math.round((regFound / regPins.length) * 100) : 0;
              return (
                <div key={reg.id} className="region-prog-item">
                  <div className="prog-row-top">
                    <span className="prog-name" style={{ color: reg.accentColor }}>
                      {reg.name} ({reg.element})
                    </span>
                    <span className="prog-nums">
                      {regFound}/{regPins.length} ({pct}%)
                    </span>
                  </div>
                  <div className="prog-track">
                    <div
                      className="prog-fill"
                      style={{ width: `${pct}%`, backgroundColor: reg.accentColor }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="progress-section">
          <h3>Rincian Peti Harta Karun</h3>
          <div className="chest-breakdown-grid">
            {chestCategories.map((cat) => {
              const items = allPins.filter((p) => p.category === cat.id);
              const done = items.filter((p) => foundSet.has(p.id)).length;
              return (
                <div key={cat.id} className="chest-mini-card">
                  <span className="chest-dot" style={{ backgroundColor: cat.color }} />
                  <div>
                    <div className="chest-mini-name">{cat.shortLabel}</div>
                    <div className="chest-mini-val">
                      {done} / {items.length}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
