
# Sistem Jadwal Kuliah - Praktikum Pemrograman Mobile

Proyek ini adalah implementasi aplikasi berbasis React Native (Expo) yang dikembangkan untuk memenuhi Tugas Praktikum Pemrograman Mobile. Sistem ini menampilkan informasi jadwal perkuliahan mahasiswa secara terstruktur dengan memanfaatkan berbagai teknik rendering data statis dalam satu aplikasi.

## Deskripsi Tugas
Fokus utama dari pengembangan aplikasi ini adalah penerapan dan pengelolaan list data (*Handling Lists & Data Rendering*). Data yang digunakan dalam aplikasi bersumber dari array statis yang didefinisikan secara internal (hardcode).

## Fitur Utama dan Implementasi Teknis

Aplikasi ini terdiri dari tiga layar utama yang masing-masing mendemonstrasikan metode rendering data yang berbeda:

1. **Halaman Ringkasan Mata Kuliah**
   - Menampilkan ringkasan seluruh mata kuliah yang diambil pada semester berjalan.
   - **Teknik Rendering:** Menggunakan metode `.map()` dari fungsi bawaan JavaScript.
   - **Data yang Ditampilkan:** Nama mata kuliah, kode, jumlah SKS, dan nama dosen pengampu.

2. **Halaman Daftar Pertemuan**
   - Menampilkan agenda perkuliahan dengan total 20 pertemuan.
   - **Teknik Rendering:** Menggunakan komponen `FlatList`.
   - **Implementasi Properti Utama:** - `keyExtractor`: Memberikan identifier unik pada setiap item.
     - `ItemSeparatorComponent`: Memberikan jarak dan batas visual antar item pertemuan.
     - `ListHeaderComponent`: Menampilkan judul halaman dan total pertemuan.
     - `ListEmptyComponent`: Menyediakan fallback antarmuka jika data tidak ditemukan.

3. **Halaman Jadwal Mingguan**
   - Menampilkan jadwal perkuliahan yang dikelompokkan secara terstruktur berdasarkan hari.
   - **Teknik Rendering:** Menggunakan komponen `SectionList`.
   - **Detail Visual:** Mengimplementasikan properti `renderSectionHeader` untuk membedakan gaya visual antara judul hari dan rincian jadwal.

## Teknologi yang Digunakan
- **Framework Utama:** React Native (Expo)
- **Bahasa Pemrograman:** TypeScript
- **Navigasi:** React Navigation (`@react-navigation/bottom-tabs`)
- **Manajemen State & Data (Mock):** Zustand & TanStack Query (React Query)
- **Ikonografi:** `@expo/vector-icons` (Ionicons)

## Tangkapan Layar (Screenshots)



| Halaman Ringkasan Mata Kuliah | Halaman Daftar Pertemuan | Halaman Jadwal Mingguan |
| :---: | :---: | :---: |
| <img src="./assets/screenshots/Screenshot%202026-07-05%20112722.png" width="250"> | <img src="./assets/screenshots/Screenshot%202026-07-05%20112743.png" width="250"> | <img src="./assets/screenshots/Screenshot%202026-07-05%20112803.png" width="250"> |
## Panduan Instalasi dan Penggunaan

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di lingkungan lokal Anda:

1. **Kloning Repositori**
```bash
   git clone <URL_REPOSITORY_ANDA>
   cd JadwalKuliahApp
```


2. **Instalasi Dependensi** : 
Pastikan Anda telah menginstal Node.js. Jalankan perintah berikut untuk mengunduh seluruh pustaka yang diperlukan:
```bash
npm install

```


3. **Menjalankan Aplikasi**:
Mulai server pengembangan Expo:
```bash
npx expo start

```


Gunakan aplikasi Expo Go pada perangkat seluler Anda untuk memindai kode QR yang muncul di terminal, atau tekan tombol `a` untuk menjalankan aplikasi pada Emulator Android.

---

**Pengembang:**
Dafri Mulya,
Mahasiswa Teknik Informatika, Universitas Islam Riau
, Semester 6

