# English Club App

**English Club App** adalah aplikasi web *full-stack* yang dirancang khusus untuk mewadahi aktivitas komunitas dan organisasi bahasa Inggris. Aplikasi ini memungkinkan anggota untuk saling berbagi materi pembelajaran (*Material Hub*), mengelola jadwal kegiatan seperti latihan *speaking* atau debat (*Event Scheduler*), serta berinteraksi melalui fitur ruang diskusi pada setiap materi yang dibagikan.

Aplikasi ini dibangun menggunakan arsitektur modern dengan **React.js** (antarmuka berdesain *glassmorphism*), **Node.js & Express.js** sebagai *backend*, dan **MySQL** sebagai sistem basis data.

---

## Panduan Menjalankan Aplikasi Secara Lokal

Berikut adalah panduan langkah demi langkah untuk menjalankan *backend* dan *frontend* aplikasi ini di komputer lokal:

### 1. Persiapan Lingkungan (*Prerequisites*)
Pastikan perangkat lunak berikut sudah terinstal di komputer Anda:
- **Node.js** (untuk menjalankan *server* dan *environment* React).
- **XAMPP** (untuk menjalankan Apache dan MySQL *database*).

### 2. Setup Basis Data (MySQL)
1. Buka aplikasi **XAMPP Control Panel** dan klik **Start** pada modul **Apache** dan **MySQL**.
2. Buka *browser* dan akses alamat http://localhost/phpmyadmin.
3. Buat basis data (*database*) baru dengan nama `db_english_club`.
4. Masuk ke database `db_english_club` tersebut, klik tab **Import** di bagian atas, pilih file **`db_english_club.sql`** yang sudah tersedia di dalam folder utama proyek ini, lalu klik **Import** (atau **Go**) di bagian bawah untuk menyinkronkan seluruh tabel otomatis.

### 3. Menjalankan Backend
1. Buka terminal (atau *command prompt*).
2. Arahkan direktori aktif ke dalam folder `backend`:
   cd backend
3. Instal semua dependensi yang dibutuhkan dengan perintah:
   npm install
4. Nyalakan *server backend* dengan perintah:
   node index.js
5. Pastikan muncul indikator di terminal bahwa server telah berjalan (misalnya pada http://localhost:8080) dan basis data berhasil terkoneksi.

### 4. Menjalankan Frontend
1. Buka *tab* terminal baru (biarkan terminal *backend* tetap menyala).
2. Arahkan direktori aktif ke dalam folder `frontend`:
   cd frontend
3. Instal semua dependensi *frontend* dengan perintah:
   npm install
4. Jalankan aplikasi web dengan perintah:
   npm start
5. *Browser* akan secara otomatis terbuka dan menampilkan antarmuka aplikasi pada alamat http://localhost:3000.
