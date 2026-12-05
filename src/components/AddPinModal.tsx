import React, { useState } from 'react';
import { Camera, Plus, Trash2, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { REGIONS } from '../data/regions';
import { CategoryId, MapPin, RegionId } from '../types';
import { compressImageFile } from '../utils/storage';

interface AddPinModalProps {
  coords: { x: number; y: number } | null;
  onClose: () => void;
  onCreatePin: (pin: MapPin) => void;
}

function guessRegionFromCoords(x: number, y: number): RegionId {
  let closest = REGIONS[0].id;
  let bestDist = Infinity;
  for (const r of REGIONS) {
    const d = Math.hypot(r.centerX - x, r.centerY - y);
    if (d < bestDist) {
      bestDist = d;
      closest = r.id;
    }
  }
  return closest;
}

export const AddPinModal: React.FC<AddPinModalProps> = ({
  coords,
  onClose,
  onCreatePin
}) => {
  const [title, setTitle] = useState('');
  const [region, setRegion] = useState<RegionId>('mondstadt');
  const [category, setCategory] = useState<CategoryId>('chest_exquisite');
  const [description, setDescription] = useState('');
  const [stepsText, setStepsText] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  React.useEffect(() => {
    if (coords) {
      setRegion(guessRegionFromCoords(coords.x, coords.y));
    }
  }, [coords]);

  if (!coords) return null;

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file);
      setImages((prev) => [...prev, dataUrl]);
    } catch {
      // Ignore invalid image
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const guideSteps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newPin: MapPin = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      region,
      category,
      x: Number(coords.x.toFixed(2)),
      y: Number(coords.y.toFixed(2)),
      description:
        description.trim() || 'Pin lokasi kustom yang disimpan secara offline di perangkat.',
      guideSteps: guideSteps.length > 0 ? guideSteps : ['Lokasi ditandai oleh pengguna.'],
      images,
      isCustom: true,
      createdAt: new Date().toISOString()
    };

    onCreatePin(newPin);
    setTitle('');
    setDescription('');
    setStepsText('');
    setImages([]);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Tambah Pin Kustom Offline</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <p className="dialog-sub">
          Koordinat terpilih: X {coords.x.toFixed(1)}% · Y {coords.y.toFixed(1)}%
        </p>

        <form onSubmit={handleSubmit} className="pin-form">
          <label>
            <span>Judul Lokasi / Peti *</span>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Precious Chest di Gua Air Terjun"
            />
          </label>

          <div className="form-row-2">
            <label>
              <span>Wilayah</span>
              <select value={region} onChange={(e) => setRegion(e.target.value as RegionId)}>
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Kategori</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>Deskripsi Singkat</span>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Keterangan singkat lokasi peti/puzzle..."
            />
          </label>

          <label>
            <span>Langkah Panduan (1 baris = 1 langkah)</span>
            <textarea
              rows={3}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              placeholder={'Nyalakan 3 obor Pyro\nKalahkan musuh yang muncul\nBuka peti'}
            />
          </label>

          <div className="form-photos">
            <div className="section-row">
              <span>Foto Lokasi Offline ({images.length})</span>
              <label className="upload-photo-btn">
                <Camera size={14} />
                <span>{uploading ? 'Memproses...' : 'Pilih Foto'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  disabled={uploading}
                  hidden
                />
              </label>
            </div>
            {images.length > 0 && (
              <div className="mini-photo-list">
                {images.map((src, idx) => (
                  <div key={idx} className="mini-photo-item">
                    <img src={src} alt={`Upload ${idx + 1}`} />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="dialog-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              <Plus size={16} /> Simpan Pin Offline
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
