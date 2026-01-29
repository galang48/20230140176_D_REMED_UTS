# Test Endpoint API
# 1. Public
- ![Melihat semua buku](ss/get_public.png)
- ![Melihat detail id buku](ss/detail_id_public.png)

# 2. Admin
- ![Admin create](ss/create.png)
- ![Admin update](ss/update.png)
- ![Admin delete](ss/delete.png)

# 3. User
- ![Minjam buku](ss/minjam_buku.png)

# Tampilan Web
# 1. Public
- ![Melihat semua buku web](ss/get_public_web.png)
- ![Melihat detail id buku web](ss/detail_id_web.png)

# 2. Admin
- ![Admin create web](ss/create_web.png)
- ![Admin update web](ss/update_web.png)
- ![Admin delete web](ss/delete_web.png)

# 3. User
- ![Minjam buku web](ss/minjam_buku_web.png)

# Struktur Database
- ![Table_books](ss/table_book.png)
- ![Table_borrowlogs](ss/table_borrow.png)

# Sistem Perpustakaan dengan Geolokasi

Dashboard manajemen perpustakaan dengan fitur peminjaman berbasis geolokasi, dibangun menggunakan Node.js, Express, dan Sequelize.

## Fitur
- **Simulasi Role**: Role Admin dan User disimulasikan melalui Headers (`x-user-role`).
- **Geolokasi**: Melacak latitude/longitude ketika user meminjam buku.
- **UI Modern**: Antarmuka Glassmorphism "God-Tier" dengan efek 3D tilt dan navigasi SPA.
- **Validasi Kuat**: Validasi input real-time dengan feedback visual (efek getar/glow merah) untuk menjaga integritas data.
- **Notifikasi Langsung**: Sistem notifikasi "Toast" kustom untuk memberikan feedback instan pada setiap aksi.
- **Pencarian Katalog**: Fitur lookup publik untuk melihat detail buku spesifik berdasarkan ID.

## Teknologi
- **Backend**: Node.js, Express.js
- **Database**: mysql2, Sequelize ORM
- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JS

## Instalasi

1.  **Instalasi Dependensi**
    ```bash
    npm install
    ```

2.  **Konfigurasi Database**
    Update file `.env` dengan kredensial MySQL Anda:
    ```env
    DB_NAME=library_geo
    DB_USER=root
    DB_PASS=
    DB_PORT=3306
    DB_HOST=localhost
    ```

3.  **Jalankan Aplikasi**
    ```bash
    npm run dev
    ```
    Akses dashboard di `http://localhost:3000`.

## Endpoint API

### Publik
- `GET /api/books` - Menampilkan semua buku
- `GET /api/books/:id` - Melihat detail buku

### Admin (Header `x-user-role: admin`)
- `POST /api/books` - Tambah buku baru
- `PUT /api/books/:id` - Update data buku
- `DELETE /api/books/:id` - Hapus buku

### User (Header `x-user-role: user`, `x-user-id: [id]`)
- `POST /api/borrow` - Pinjam buku dengan data lokasi
  - Body: `{ bookId, latitude, longitude }`

## Struktur Database
- **Books**: `id`, `title`, `author`, `stock`
- **BorrowLogs**: `id`, `userId`, `bookId`, `borrowDate`, `latitude`, `longitude`


