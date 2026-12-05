# Teyvat Offline Map (Proyek Android / Capacitor)

Aplikasi peta interaktif Genshin Impact **100% offline** bergaya HoYoLAB yang dibungkus menjadi proyek Android Capacitor agar siap di-build menjadi file `.apk`.

## Fitur Utama
- **Peta Dunia Interaktif (Pan & Pinch-to-Zoom)**: Mendukung sentuhan layar HP, zoom tombol, dan lompat cepat ke wilayah (*Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan*).
- **Filter Lengkap ala HoYoLAB**:
  - **Peti Harta Karun**: Common, Exquisite, Precious, Luxurious, Remarkable Chest.
  - **Oculus**: Anemoculus, Geoculus, Electroculus, Dendroculus, Hydroculus, Pyroculus.
  - **Navigasi & Tantangan**: Teleport Waypoint, Statue of The Seven, Domain, World Boss.
  - **Puzzle & Material**: Seelie, Time Trial, Elemental Mechanism, Local Specialty, Crystal & Ore.
- **Gambar Fitur & Galeri Lokasi Offline**: Setiap pin dilengkapi foto ilustrasi lokasi yang tersimpan langsung di dalam aplikasi (bisa diperbesar/lightbox), plus fitur **Tambah Foto Lokal** dari galeri HP.
- **Tandai Sudah Ditemukan & Pelacak Progres (%)**: Hitung persentase eksplorasi per wilayah, jumlah peti, dan estimasi Primogems.
- **Tambah Pin Kustom & Backup Offline**: Tambahkan titik lokasi baru di peta beserta foto & langkah panduan, lalu ekspor/impor backup `.json` (disimpan di IndexedDB).

## Cara Build Menjadi File `.apk`

### Opsi 1 — Otomatis via GitHub Actions (Tanpa PC)
1. Upload seluruh folder proyek ini ke repository GitHub Anda.
2. Buka tab **Actions** → pilih workflow **Build Android APK (Capacitor)** → klik **Run workflow**.
3. Setelah selesai, unduh file `teyvat-offline-map-debug-apk` (`app-debug.apk`) dari bagian **Artifacts**.

### Opsi 2 — Build di PC / Android Studio
1. Pastikan **Node.js**, **pnpm**, **Java JDK 21**, dan **Android Studio / Android SDK** terpasang.
2. Jalankan di root proyek:
   ```bash
   pnpm install
   pnpm build
   npx cap sync android
   ```
3. Buka folder `android/` di **Android Studio** atau jalankan lewat terminal:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
4. Hasil APK berada di:
   `android/app/build/outputs/apk/debug/app-debug.apk`
