import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Circle,
  Compass,
  Image as ImageIcon,
  Maximize2,
  Save,
  Trash2,
  X
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { REGION_MAP } from '../data/regions';
import { MapPin } from '../types';
import { compressImageFile } from '../utils/storage';
import { CategoryGlyph } from './PinIcon';

interface PinDetailModalProps {
  pin: MapPin | null;
  isFound: boolean;
  userNote: string;
  extraImages: string[];
  onClose: () => void;
  onToggleFound: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onAddExtraImage: (id: string, dataUrl: string) => void;
  onRemoveExtraImage: (id: string, index: number) => void;
  onDeleteCustomPin: (id: string) => void;
}

export const PinDetailModal: React.FC<PinDetailModalProps> = ({
  pin,
  isFound,
  userNote,
  extraImages,
  onClose,
  onToggleFound,
  onSaveNote,
  onAddExtraImage,
  onRemoveExtraImage,
  onDeleteCustomPin
}) => {
  const [noteDraft, setNoteDraft] = useState(userNote);
  const [noteSavedFlash, setNoteSavedFlash] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  React.useEffect(() => {
    setNoteDraft(userNote);
    setNoteSavedFlash(false);
  }, [pin?.id, userNote]);

  if (!pin) return null;

  const category = CATEGORY_MAP[pin.category];
  const region = REGION_MAP[pin.region];
  const allImages = [...pin.images, ...extraImages];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageFile(file);
      onAddExtraImage(pin.id, compressed);
    } catch {
      // Ignore invalid image files silently
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveNote = () => {
    onSaveNote(pin.id, noteDraft);
    setNoteSavedFlash(true);
    setTimeout(() => setNoteSavedFlash(false), 1800);
  };

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}>
        <div className="detail-sheet" onClick={(e) => e.stopPropagation()}>
          <div className="sheet-handle" />

          <div className="detail-header">
            <div className="detail-badges">
              <span
                className="badge-pill"
                style={{ '--badge-color': category.color } as React.CSSProperties}
              >
                <CategoryGlyph category={pin.category} size={13} />
                {category.label}
              </span>
              <span
                className="badge-pill subtle"
                style={{ '--badge-color': region.accentColor } as React.CSSProperties}
              >
                <Compass size={12} /> {region.name}
              </span>
              {pin.difficulty && <span className="badge-pill muted">{pin.difficulty}</span>}
              {pin.isCustom && <span className="badge-pill custom">Pin Kustom</span>}
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="Tutup detail">
              <X size={18} />
            </button>
          </div>

          <h2 className="detail-title">{pin.title}</h2>
          <p className="detail-coords">
            Koordinat Peta: X {pin.x.toFixed(1)}% · Y {pin.y.toFixed(1)}%
            {pin.rewardText ? ` · Hadiah: ${pin.rewardText}` : ''}
          </p>

          <div className="detail-body">
            {/* Galeri Gambar Fitur */}
            <div className="feature-gallery-section">
              <div className="section-row">
                <h3>
                  <ImageIcon size={15} /> Gambar Lokasi & Fitur ({allImages.length})
                </h3>
                <label className="upload-photo-btn">
                  <Camera size={14} />
                  <span>{uploading ? 'Memproses...' : 'Tambah Foto'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={uploading}
                    hidden
                  />
                </label>
              </div>

              {allImages.length > 0 ? (
                <div className="gallery-strip">
                  {allImages.map((src, idx) => {
                    const isExtra = idx >= pin.images.length;
                    const extraIdx = idx - pin.images.length;
                    return (
                      <div key={`${src.slice(0, 24)}-${idx}`} className="gallery-card">
                        <img
                          src={src}
                          alt={`${pin.title} gambar ${idx + 1}`}
                          onClick={() => setLightboxSrc(src)}
                        />
                        <button
                          className="gallery-zoom-btn"
                          onClick={() => setLightboxSrc(src)}
                          title="Perbesar gambar"
                        >
                          <Maximize2 size={13} />
                        </button>
                        {isExtra && (
                          <button
                            className="gallery-del-btn"
                            onClick={() => onRemoveExtraImage(pin.id, extraIdx)}
                            title="Hapus foto tambahan"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-gallery">
                  Belum ada foto. Tap &ldquo;Tambah Foto&rdquo; untuk menyimpan screenshot lokasi secara offline.
                </div>
              )}
            </div>

            <p className="detail-desc">{pin.description}</p>

            {pin.guideSteps.length > 0 && (
              <div className="guide-box">
                <h3>Panduan Mendapatkan</h3>
                <ol>
                  {pin.guideSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            <div className="note-box">
              <div className="section-row">
                <h3>Catatan Offline Pribadi</h3>
                <button className="save-note-btn" onClick={handleSaveNote}>
                  <Save size={13} /> {noteSavedFlash ? 'Tersimpan!' : 'Simpan'}
                </button>
              </div>
              <textarea
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Tulis catatan (misal: butuh karakter Pyro/Geo, puzzle malam hari, dll)..."
              />
            </div>
          </div>

          <div className="detail-footer">
            <button
              className={`primary-found-btn ${isFound ? 'found' : ''}`}
              onClick={() => onToggleFound(pin.id)}
            >
              {isFound ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              <span>{isFound ? 'Sudah Ditemukan (Batalkan)' : 'Tandai Sudah Ditemukan'}</span>
            </button>

            {pin.isCustom && (
              <button
                className="danger-outline-btn"
                onClick={() => onDeleteCustomPin(pin.id)}
                title="Hapus pin kustom"
              >
                <Trash2 size={17} />
              </button>
            )}
          </div>
        </div>
      </div>

      {lightboxSrc && (
        <div className="lightbox-overlay" onClick={() => setLightboxSrc(null)}>
          <button className="lightbox-close" onClick={() => setLightboxSrc(null)}>
            <X size={22} />
          </button>
          <img src={lightboxSrc} alt="Pratinjau gambar lokasi" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
};
