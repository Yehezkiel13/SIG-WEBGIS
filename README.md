
---

# 📄 DOKUMENTASI LAPORAN (VERSI AKADEMIK)

Berikut versi narasi (tinggal copy ke Word):

---

## 📌 1. Pendahuluan

Praktikum ini bertujuan untuk mengembangkan aplikasi WebGIS berbasis full-stack yang mampu mengintegrasikan database spasial, backend API, dan visualisasi peta berbasis web. Aplikasi ini dirancang untuk mengelola data fasilitas publik secara dinamis melalui fitur CRUD serta dilengkapi dengan sistem autentikasi.

---

## 📌 2. Metodologi

Pengembangan sistem dilakukan menggunakan pendekatan client-server, dengan pembagian sebagai berikut:

- Backend menggunakan FastAPI
- Database menggunakan PostgreSQL dengan ekstensi PostGIS
- Frontend menggunakan HTML, JavaScript, dan Leaflet.js

Data spasial disimpan dalam bentuk:
- Polygon (wilayah)
- LineString (jalan)
- Point (fasilitas publik)

---

## 📌 3. Implementasi Sistem

### 3.1 Backend API

Backend dibangun menggunakan FastAPI dengan beberapa endpoint utama:

- Endpoint autentikasi (`/register`, `/login`)
- Endpoint GeoJSON untuk visualisasi peta
- Endpoint CRUD fasilitas publik

Data spasial dikonversi ke format GeoJSON menggunakan fungsi `ST_AsGeoJSON`.

---

### 3.2 Database Spasial

Database menggunakan PostgreSQL dengan ekstensi PostGIS untuk mendukung penyimpanan data geometri.

Tabel utama:
- wilayah (Polygon)
- jalan (LineString)
- fasilitas_publik (Point)

---

### 3.3 Frontend WebGIS

Frontend menggunakan Leaflet.js untuk menampilkan peta interaktif.

Fitur yang diimplementasikan:
- Menampilkan data GeoJSON
- Menampilkan marker fasilitas
- Popup interaktif
- Form input data
- Klik peta untuk mengambil koordinat

---

### 3.4 Implementasi CRUD

#### Create
Data ditambahkan melalui form input yang terhubung ke API backend.

#### Read
Data ditampilkan dalam bentuk marker pada peta.

#### Update
Data dapat diubah melalui tombol edit pada popup marker.

#### Delete
Data dapat dihapus melalui tombol hapus pada popup.

---

## 📌 4. Hasil dan Pembahasan

Aplikasi berhasil menampilkan data spasial secara interaktif pada peta. Pengguna dapat menambahkan, mengubah, dan menghapus data fasilitas publik secara langsung melalui antarmuka peta.

Integrasi antara backend dan frontend berjalan dengan baik menggunakan format GeoJSON.

---

## 📌 5. Kesimpulan

Aplikasi WebGIS yang dikembangkan telah memenuhi seluruh kebutuhan praktikum, yaitu:

- Integrasi database spasial
- Implementasi API backend
- Visualisasi peta interaktif
- Fitur autentikasi
- Implementasi CRUD lengkap

Sistem ini menunjukkan bahwa teknologi WebGIS dapat digunakan untuk pengelolaan data spasial secara efektif dan interaktif.

---

# 🎯 FINAL STEP

Sekarang kamu tinggal:

✅ copy README ke file `README.md`  
✅ copy laporan ke Word  
✅ tambahkan screenshot  

---

Kalau kamu mau, saya bisa bantu:
- 📸 teks caption screenshot
- 🎯 revisi biar lebih "nilai A"
- 🧠 latihan presentasi

Tinggal bilang 👍