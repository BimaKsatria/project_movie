# Entertainment Hub — React Frontend

Frontend demo aplikasi Entertainment Hub berdasarkan referensi desain Figma.

## Fitur
- Login dan registrasi (validasi dasar di sisi frontend; demo menggunakan localStorage)
- Home dengan pencarian dan daftar konten
- Halaman detail konten
- Tombol trailer (modal placeholder)
- Simpan/hapus favorit
- Profile, Recent, History, dan Saved
- Responsive untuk desktop dan mobile

## Menjalankan project

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

Untuk membuat build production:

```bash
npm run build
```

## Catatan integrasi backend
Saat ini autentikasi, daftar konten, dan favorit menggunakan data demo/localStorage agar UI dapat diuji tanpa backend. Untuk versi final tugas, hubungkan fungsi pada `src/App.jsx` ke REST API Express/MongoDB (misalnya endpoint `/api/users/register`, `/api/users/login`, `/api/contents`, `/api/favorites`, dan `/api/reviews`). Ganti data `posters` dengan response API dan gunakan token JWT untuk request yang memerlukan autentikasi.
