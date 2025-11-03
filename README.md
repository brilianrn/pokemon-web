# 🧩 Pokemon Web V2

Proyek ini adalah aplikasi **Pokemon Web** sederhana yang dibangun menggunakan **Nuxt 4 + Vue 3 + TailwindCSS** dengan integrasi **Vaul Drawer** untuk tampilan detail Pokémon, serta menggunakan **Axios** untuk pengambilan data dari [PokéAPI](https://pokeapi.co).

---

## 🚀 Teknologi yang Digunakan

- **Nuxt 4 (App Router)**
- **Vue 3 Composition API**
- **TailwindCSS v4**
- **Vaul-Vue** (untuk Drawer)
- **Axios** (HTTP client)
- **TypeScript Support**

---

## 📦 Struktur Folder

```
app/
├── components/
│   └── organisms/
│       └── home/
│           └── card-poke.vue
├── pages/
│   └── index.vue
├── shared/
│   ├── assets/
│   │   └── images/
|   |   └── fonts/
│   └── styles/
│       ├── main.css
│       └── font.css
└── packages/
    ├── home/
    │   ├── controller.ts
    │   ├── repository.ts
    │   └── usecase.ts
```

---

## ⚙️ Cara Menjalankan Proyek

### 1. Clone Repository

```bash
git clone https://github.com/username/pokemon-web.git
cd pokemon-web
```

### 2. Install Dependencies

Pastikan sudah menginstal **Node.js v20.19.0+** dan **npm** atau **pnpm**.

```bash
npm install
# atau
pnpm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Akses aplikasi di:
👉 [http://localhost:4007](http://localhost:4007)

---

## 🏗️ Build untuk Production

```bash
npm run build
npm run preview
```

Server preview akan berjalan di port default Nuxt (biasanya `3000` atau `4007` tergantung konfigurasi).

---

## 🧰 Scripts Tersedia

| Script                | Deskripsi                                               |
| --------------------- | ------------------------------------------------------- |
| `npm run dev`         | Menjalankan server development di port 4007             |
| `npm run build`       | Build aplikasi untuk production                         |
| `npm run preview`     | Menjalankan hasil build untuk testing lokal             |
| `npm run generate`    | Generate versi static dari aplikasi                     |
| `npm run postinstall` | Menjalankan `nuxt prepare` setelah instalasi dependensi |

---

## 🧠 Catatan Tambahan

- Drawer detail Pokémon menggunakan **Vaul-Vue**, pastikan library sudah terinstall dengan benar.
- TailwindCSS diintegrasikan via `@nuxtjs/tailwindcss` + `@tailwindcss/vite`.
- Pastikan environment mendukung module ESM (`"type": "module"` di `package.json`).

---

## ✨ Preview UI

- Halaman utama menampilkan list Pokémon #001–#151
- Klik salah satu kartu Pokémon untuk membuka drawer dengan:

  - Detail Pokémon (Weight, Height, Types)
  - Moves (dengan tombol “Show More / Show Less”)
  - Smooth animation dan desain modern berbasis Tailwind

---

📚 **Author:** Brilian Rachmad Nurwachidin
📅 **Last Updated:** November 2025
