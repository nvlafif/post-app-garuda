# PostManager — Full-Stack Post Management Application

Aplikasi manajemen post full-stack yang dibangun menggunakan **Laravel REST API** (Sanctum Token Authentication & PostgreSQL) sebagai backend dan **Next.js App Router** (TypeScript, Tailwind CSS, & DaisyUI) sebagai frontend.

---

## Tech Stack

- **Backend:** PHP 8.2+, Laravel, Laravel Sanctum (Bearer Token), PostgreSQL (v16 pada Docker)
- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS v4, DaisyUI v5
- **Containerization:** Docker & Docker Compose

---

## Panduan Instalasi & Menjalankan Proyek

### 1. Clone Repository

Buka terminal (PowerShell / Bash / Command Prompt), lalu unduh repository dan masuk ke direktori proyek:

```bash
git clone [https://github.com/nvlafif/post-app-garuda.git](https://github.com/nvlafif/post-app-garuda.git)
cd post-app-garuda
```

---

### 2. Jalankan Aplikasi (Pilih Salah Satu Opsi)

#### Opsi A: Menjalankan Seluruh Stack dengan Docker Compose (Direkomendasikan)

**Prasyarat:**
- **Docker** dan **Docker Compose** sudah terpasang dan aktif.
- Pastikan port **`3000`**, **`8000`**, dan **`5432`** tidak sedang digunakan oleh layanan lokal lain (seperti PostgreSQL lokal atau server pengembangan lain).

**Langkah Menjalankan:**
1. Dari direktori root `post-app-garuda`, bangun dan jalankan seluruh container:
   ```bash
   docker compose up --build -d
   ```
   *(Opsional — jika koneksi internet tidak stabil saat mengunduh dependensi `npm` dan `composer` secara bersamaan, bangun masing-masing image secara berurutan terlebih dahulu)*:
   ```bash
   docker compose build nextjs
   docker compose build laravel
   docker compose up -d
   ```
2. Pantau log container backend hingga proses konfigurasi `.env`, `migrate --seed`, dan server selesai dijalankan:
   ```bash
   docker compose logs -f laravel
   ```
   Tunggu hingga muncul baris `INFO Server running on [http://0.0.0.0:8000]`, lalu tekan `Ctrl + C` untuk keluar dari tampilan log.
3. Akses layanan melalui browser:
   - **Frontend Web (Next.js):** `http://localhost:3000`
   - **Backend REST API (Laravel):** `http://localhost:8000/api`
   - **Database (PostgreSQL):** `localhost:5432`
4. Untuk menghentikan seluruh container:
   ```bash
   docker compose down
   ```
   *(Tambahkan flag `-v` menjadi `docker compose down -v` apabila ingin menghapus volume database dan mengulang data dari awal).*

---

#### Opsi B: Instalasi dan Menjalankan Secara Manual (Tanpa Docker)

**Prasyarat:**
- **PHP >= 8.2** (dengan ekstensi `pdo_pgsql` dan `pgsql` aktif) & **Composer**
- **Node.js >= 20** & **npm**
- **PostgreSQL >= 14**

**1. Siapkan Database PostgreSQL**
Pastikan layanan PostgreSQL aktif pada port `5432`, lalu buat database baru bernama `post_app`:
```sql
CREATE DATABASE post_app;
```

**2. Jalankan Backend API (`./laravel`)**
Buka terminal pertama, masuk ke folder `laravel`, dan jalankan perintah berikut:
```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
```
Buka file `laravel/.env` dan sesuaikan kredensial PostgreSQL lokal Anda:
```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=post_app
DB_USERNAME=postgres
DB_PASSWORD=postgres
```
Jalankan migrasi tabel, *seeder* data awal, dan nyalakan server Laravel:
```bash
php artisan migrate --seed
php artisan serve
```
Backend REST API aktif di `http://localhost:8000/api`.

**3. Jalankan Frontend Web (`./nextjs`)**
Buka terminal kedua, masuk ke folder `nextjs`, dan jalankan perintah berikut:
```bash
cd nextjs
npm install
cp .env.example .env.local
```
Pastikan file `nextjs/.env.local` mengarah ke URL backend:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```
Nyalakan server pengembangan Next.js:
```bash
npm run dev
```
Frontend aplikasi aktif di `http://localhost:3000`.

---

## Akun Uji (Database Seeder)

Perintah `php artisan migrate --seed` otomatis membuat 2 akun uji beserta 15 post contoh untuk menguji *pagination*, filter **Post Saya**, dan otorisasi kepemilikan post:

| Nama | Email | Password |
| :--- | :--- | :--- |
| Alice Pratama | `alice@example.com` | `password123` |
| Budi Santoso | `budi@example.com` | `password123` |

---

## Catatan Khusus Struktur Proyek & Keputusan Teknis

### 1. Struktur Monorepo Terpisah (`/laravel` & `/nextjs`)
```text
post-app-garuda/
├── docker-compose.yml        # Orkestrasi 3 service: postgres, laravel, nextjs
├── README.md                 # Dokumentasi instalasi & arsitektur
├── laravel/                  # Pure REST API Backend (Laravel + Sanctum)
│   ├── app/Http/Controllers/Api/
│   ├── bootstrap/app.php
│   ├── database/migrations/
│   ├── database/seeders/
│   ├── routes/api.php
│   ├── .env.example
│   └── Dockerfile
└── nextjs/                   # Frontend Client Application (Next.js App Router)
    ├── src/app/
    │   ├── login/
    │   ├── register/
    │   └── posts/
    │       ├── page.tsx      # Halaman Semua Post
    │       ├── my/page.tsx   # Halaman Post Saya
    │       ├── create/
    │       └── [id]/
    ├── src/components/       # Navbar, PostsFeed, DeleteConfirmModal, StatusModal
    ├── src/context/          # AuthContext (manajemen sesi & Bearer token)
    ├── src/lib/              # apiFetch HTTP client & flash modal helper
    ├── src/types/            # Definisi tipe TypeScript
    ├── .env.example
    └── Dockerfile
```
- **Pemisahan Tanggung Jawab (*Decoupled Architecture*):** Backend Laravel bertindak murni sebagai *headless* REST API yang hanya mengembalikan JSON, sedangkan seluruh *routing* halaman dan *rendering* antarmuka ditangani oleh Next.js App Router.
- **Otomatisasi Konfigurasi Docker:** `docker-compose.yml` secara otomatis menyalin `.env.example` menjadi `.env`, menyinkronkan `DB_HOST=postgres` beserta kredensial PostgreSQL container, menghasilkan `APP_KEY`, serta menjalankan `php artisan migrate --seed --force` saat startup tanpa memerlukan konfigurasi manual tambahan.

### 2. Autentikasi Stateless Bearer Token (Laravel Sanctum)
- Menggunakan **Sanctum Personal Access Tokens** (`Authorization: Bearer <token>`) dibandingkan *cookie-based SPA session* agar komunikasi lintas origin antara `localhost:3000` dan `localhost:8000` berjalan *stateless* tanpa kompleksitas *CSRF cookie handshake*.
- Saat user melakukan `POST /api/logout`, hanya token aktif pada sesi/perangkat tersebut yang dihapus (`$request->user()->currentAccessToken()->delete()`), sehingga sesi user pada perangkat lain tetap aman.

### 3. Konsistensi Respons JSON & Penanganan Error API (`bootstrap/app.php`)
- Konfigurasi middleware `redirectGuestsTo` dan `shouldRenderJsonWhen` disesuaikan pada `laravel/bootstrap/app.php` khusus untuk prefix `/api/*`. Hal ini mencegah Laravel melakukan *redirect* ke `route('login')` (yang memicu error `500 Route [login] not defined` pada aplikasi API-only) dan menjamin respons **`401 Unauthorized`** berbentuk JSON yang konsisten meskipun klien tidak mengirimkan header `Accept: application/json`.
- Seluruh endpoint mematuhi kontrak kode status HTTP standar:
  - `200 OK` (sukses membaca, memperbarui, menghapus data, login, atau logout)
  - `201 Created` (sukses registrasi user baru atau membuat post baru)
  - `401 Unauthorized` (token tidak disertakan, tidak valid, atau sudah dicabut)
  - `403 Forbidden` (user terautentikasi mencoba mengedit/menghapus post milik user lain)
  - `404 Not Found` (ID post tidak ditemukan di database)
  - `422 Unprocessable Content` (kegagalan validasi input form)

### 4. Otorisasi Kepemilikan Resource (Resource Ownership Check)
- Pada `PostController@update` dan `PostController@destroy`, sistem memvalidasi kesesuaian pemilik post (`(int) $post->user_id !== (int) $request->user()->id`) dan mengembalikan HTTP `403 Forbidden` jika tidak cocok. - Di sisi frontend, tombol **Edit** dan **Hapus** hanya dirender apabila `user.id === post.user_id`, dan halaman `/posts/[id]/edit` turut memblokir akses langsung via URL jika user bukan pemilik post.  ### 5. Server-Side Pagination & Filter Kepemilikan (`?mine=1`) - Endpoint `GET /api/posts` memproses paginasi langsung di tingkat query database (`Post::with('user:id,name,email')->latest()->paginate($perPage)`).
- Parameter `per_page` dibatasi secara eksplisit hanya menerima nilai **`5`** atau **`10`** (default `5`) untuk mencegah permintaan *query* berukuran besar secara sewenang-wenang oleh klien.
- Mendukung parameter opsional **`mine=1`** (`GET /api/posts?mine=1`) untuk menyaring daftar post milik pengguna yang sedang login (digunakan pada menu **Post Saya**) dengan paginasi *server-side* yang tetap terjaga.

### 6. Arsitektur Frontend Next.js 16, Reusable Components, & `<Suspense>`
- **Sentralisasi HTTP Client (`src/lib/api.ts`):** Seluruh panggilan API dibungkus dalam fungsi `apiFetch` yang otomatis menyisipkan header `Authorization: Bearer <token>` dari `localStorage` serta mencegat respons `401 Unauthorized` pada rute terproteksi untuk membersihkan sesi lokal dan mengarahkan ulang ke `/login`.
- **Komponen Reusable (`PostsFeed.tsx` & `StatusModal.tsx`):** Logika tampilan daftar post dan paginasi dipusatkan dalam `PostsFeed.tsx` untuk melayani halaman **Semua Post** (`/posts`) maupun **Post Saya** (`/posts/my`), sementara `StatusModal.tsx` bersama helper `src/lib/flash.ts` memberikan dialog umpan balik sukses maupun gagal secara konsisten pada alur registrasi akun baru (sebelum diarahkan ke halaman `/login`) serta operasi pembuatan, pembaruan, dan penghapusan post.
- **Kompatibilitas Next.js 16 Runtime Hooks:** Komponen yang membaca data URL saat *runtime* seperti `useParams()` (pada `/posts/[id]` dan `/posts/[id]/edit`) serta `usePathname()` (pada `Navbar.tsx`) dibungkus batas `<Suspense>` agar memenuhi aturan *prerendering* Next.js 16 tanpa memblokir *rendering* rute.
- **UI System (Tailwind CSS v4 + DaisyUI v5):** Menggunakan komponen semantik DaisyUI (`card`, `join`, `modal`, `badge`, `alert`, `navbar`) dengan tema `winter` dan tipografi `Plus Jakarta Sans` untuk menjaga konsistensi tampilan serta kontras visual tanpa menambah *overhead* pustaka komponen JavaScript eksternal.

---

## Dokumentasi Endpoint REST API

Seluruh request harus menyertakan header `Accept: application/json`. Endpoint yang memerlukan autentikasi wajib menyertakan header `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/register` | Publik | Registrasi user baru & mendapatkan token | `201`, `422` |
| `POST` | `/api/login` | Publik | Login user & mendapatkan token | `200`, `401`, `422` |
| `POST` | `/api/logout` | Bearer Token | Logout & mencabut token aktif | `200`, `401` |
| `GET` | `/api/posts?page=1&per_page=5&mine=1` | Bearer Token | Daftar semua post atau filter post milik user (`mine=1` opsional) | `200`, `401` |
| `GET` | `/api/posts/{id}` | Bearer Token | Detail satu post berdasarkan ID | `200`, `401`, `404` |
| `POST` | `/api/posts` | Bearer Token | Membuat post baru milik user login | `201`, `401`, `422` |
| `PUT` | `/api/posts/{id}` | Bearer Token | Mengedit post (khusus pemilik post) | `200`, `401`, `403`, `404`, `422` |
| `DELETE` | `/api/posts/{id}` | Bearer Token | Menghapus post (khusus pemilik post) | `200`, `401`, `403`, `404` |