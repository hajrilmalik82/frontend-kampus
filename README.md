# Universitas Nusantara - Sistem Informasi Kampus & PMB

Aplikasi frontend modern untuk Universitas Nusantara (Landing Page Kampus & Sistem Penerimaan Mahasiswa Baru) yang dibangun dengan standar **Feature-Driven Architecture (FDA)** menggunakan React 19, TypeScript, Vite, Tailwind CSS, dan TanStack Query.

---

## 🚀 Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vite.dev/)
- **Routing:** [React Router v7](https://reactrouter.com/) (Code-splitting & lazy loading)
- **Data Caching & State:** [TanStack React Query v5](https://tanstack.com/query/latest)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) + [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 📁 Struktur Direktori (Feature-Driven Architecture)

```
src/
├── app/                  # Root provider global (React Query & Error Boundary)
├── assets/               # Asset statis global
├── components/           # Komponen reusable (bebas aturan bisnis)
│   ├── feedback/         # Loading spinner, ErrorBoundary, EmptyState
│   ├── layout/           # Layout global (Navbar, Footer)
│   └── ui/               # Primitif UI atomik (Button, Input)
├── config/               # Parsing variabel environment terpusat (env.ts)
├── features/             # Modul domain bisnis (Feature-Driven)
│   ├── landing/          # Fitur landing page kampus (Hero, Fakultas, Jalur Masuk)
│   └── registration/     # Fitur pendaftaran PMB (Form, kalkulasi biaya dinamis, mock data)
├── hooks/                # Custom hooks global
├── lib/                  # Inisialisasi library eksternal (axios.ts, queryClient.ts)
├── pages/                # Layer perakitan halaman (LandingPage, RegistrationPage)
├── routes/               # Manajemen navigasi terpusat (paths.ts & index.tsx)
├── types/                # TypeScript shared types
└── utils/                # Utility helpers (cn.ts)
```

---

## 🛠️ Instalasi & Menjalankan Proyek

1. **Clone repository:**
   ```bash
   git clone <url-repository-anda>
   cd frontend-app
   ```

2. **Pasang dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` pada browser Anda.

4. **Build untuk production:**
   ```bash
   npm run build
   ```

5. **Linter check:**
   ```bash
   npm run lint
   ```

---

## 📄 Lisensi
Hak Cipta &copy; 2026 Universitas Nusantara. Seluruh hak cipta dilindungi.
