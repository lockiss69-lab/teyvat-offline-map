import React, { useState } from 'react';
import { AlertTriangle, Download, RotateCcw, Upload, X } from 'lucide-react';
import { UserMapState } from '../types';
import { normalizeImportedState } from '../utils/storage';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  userState: UserMapState;
  onImportState: (incoming: UserMapState, mode: 'merge' | 'replace') => void;
  onResetAll: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  userState,
  onImportState,
  onResetAll
}) => {
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    const payload = {
      app: 'Teyvat Offline Map',
      exportedAt: new Date().toISOString(),
      ...userState
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `teyvat-offline-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('File backup JSON berhasil diunduh ke perangkat!');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const normalized = normalizeImportedState(parsed);
      onImportState(normalized, importMode);
      setStatusMsg(
        `Berhasil memulihkan ${normalized.foundIds.length} status ditemukan & ${normalized.customPins.length} pin kustom!`
      );
    } catch {
      setStatusMsg('Gagal membaca file JSON. Pastikan format backup valid.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="dialog-card" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          <h2>Backup & Restore Data Offline</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <p className="dialog-sub">
          Semua status peti ditemukan, catatan, pin kustom, dan foto lokal tersimpan offline di
          IndexedDB perangkat Anda.
        </p>

        <div className="backup-summary">
          <div>
            <strong>{userState.foundIds.length}</strong> pin ditandai selesai
          </div>
          <div>
            <strong>{userState.customPins.length}</strong> pin kustom dibuat
          </div>
          <div>
            <strong>{Object.keys(userState.pinExtraImages).length}</strong> lokasi punya foto tambahan
          </div>
        </div>

        <div className="backup-actions-box">
          <button className="btn-primary full" onClick={handleExport}>
            <Download size={16} /> Export Backup (.JSON)
          </button>

          <div className="import-box">
            <div className="import-mode-row">
              <span>Mode Import:</span>
              <button
                type="button"
                className={`chip-btn ${importMode === 'merge' ? 'gold' : ''}`}
                onClick={() => setImportMode('merge')}
              >
                Gabung (Merge)
              </button>
              <button
                type="button"
                className={`chip-btn ${importMode === 'replace' ? 'gold' : ''}`}
                onClick={() => setImportMode('replace')}
              >
                Timpa (Replace)
              </button>
            </div>
            <label className="btn-secondary full upload-label">
              <Upload size={16} /> Import File Backup / Paket Pin (.JSON)
              <input type="file" accept=".json,application/json" onChange={handleImportFile} hidden />
            </label>
          </div>
        </div>

        {statusMsg && <div className="status-toast-inline">{statusMsg}</div>}

        <div className="danger-zone">
          {!confirmReset ? (
            <button className="danger-outline-btn full" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={15} /> Reset Semua Progres Offline
            </button>
          ) : (
            <div className="confirm-reset-row">
              <span>
                <AlertTriangle size={15} /> Yakin hapus semua progres & pin kustom?
              </span>
              <div className="confirm-btns">
                <button className="btn-secondary" onClick={() => setConfirmReset(false)}>
                  Batal
                </button>
                <button
                  className="btn-danger"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    setStatusMsg('Semua progres berhasil direset.');
                  }}
                >
                  Ya, Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
