# Entertainment Hub Backend

REST API untuk React Web dan React Native.

## Menjalankan
1. Install Node.js dan siapkan MongoDB (Atlas atau lokal).
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env`.
4. Isi `MONGODB_URI` dan `JWT_SECRET` dengan nilai milikmu.
5. Jalankan `npm run dev`.

API default: `http://localhost:5000`.

## Endpoint

### Auth
- `POST /api/auth/register` — body `{ "name":"Nama", "email":"email@contoh.com", "password":"minimal8karakter" }`
- `POST /api/auth/login` — body `{ "email":"email@contoh.com", "password":"..." }`
- `GET /api/auth/me` — Bearer token.

### Content
- `GET /api/contents`
- `GET /api/contents?type=movie` (type: `movie`, `tv`, `music`)
- `GET /api/contents?search=batman`
- `GET /api/contents?genre=Action`
- `GET /api/contents/:id`
- `POST /api/contents` — admin
- `PUT /api/contents/:id` — admin
- `DELETE /api/contents/:id` — admin

### Favorites (Bearer token)
- `GET /api/favorites`
- `POST /api/favorites` — body `{ "contentId":"ID_MONGODB" }`
- `DELETE /api/favorites/:contentId`

### Reviews
- `GET /api/reviews/:contentId`
- `POST /api/reviews/:contentId` — Bearer token; body `{ "rating":5, "comment":"Bagus!" }`
- `DELETE /api/reviews/item/:reviewId` — Bearer token, hanya pemilik review.

Kirim token melalui header `Authorization: Bearer TOKEN`.

## Catatan
- Endpoint pengelolaan konten hanya untuk admin. Setelah registrasi akun admin pertama, ubah field `role` menjadi `admin` melalui MongoDB Compass.
- `image`, `fallback`, dan `trailer` disimpan sebagai string URL. Asset import lokal dari React (`src/assets`) tidak otomatis tersedia di backend; gunakan URL gambar yang dapat diakses web dan mobile.
- Logout dilakukan di frontend dengan menghapus token. JWT stateless pada versi ini tidak menggunakan blacklist.
- Untuk Expo Go di ponsel fisik, gunakan IP LAN komputer sebagai base URL API, bukan `localhost`.
