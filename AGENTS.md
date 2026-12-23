# AGENTS.md — Proje Kuralları ve AI Çalışma Rehberi

Bu dosya, Stradivarius E-Ticaret Klonu (Nuxt 3 + TypeScript + Firebase) projesinde kod üretirken ve düzenlerken uyulacak mimari kuralları tanımlar.

## Teknoloji Yığını
- **Framework:** Nuxt 3 (Vue 3 `<script setup lang="ts">`)
- **Dil:** TypeScript (`strict: true`)
- **Durum Yönetimi:** Pinia (`stores/cart.ts`) ve `useState` tabanlı composable'lar (`useAuth`, `useUserData`, `useProducts`)
- **Backend / Veritabanı:** Firebase Authentication & Firestore

## Mimari Standartlar
1. **Firestore Koleksiyonları:** 5 ayrı kök koleksiyon kullanılır: `users`, `orders`, `addresses`, `favorites`, `carts`.
2. **Layouts (`app/layouts/`):** 4 layout yapısı korunmalıdır: `default`, `auth`, `cart`, `account`.
3. **Middleware (`app/middleware/`):** 3 route middleware aktif kalmalıdır: `auth`, `guest`, `cart-not-empty`.
4. **Render Modları (`nuxt.config.ts` -> `routeRules`):**
   - **SSR:** `/`, `/category/**`, `/product/**`, `/search`, `/brand/**`, `/campaigns`
   - **SSG (Prerender):** `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`
   - **CSR:** `/cart`, `/checkout`, `/account/**`
5. **Hata Yönetimi:** Özel 404 ve genel hata sayfası `app/error.vue` üzerinden yönetilir.

## Kodlama ve Git Kuralları
- Tüm yeni sayfalar `useSeoMeta` ile uygun `title` ve `description` içermelidir.
- Tasarım dili Stradivarius minimalizminde (siyah/beyaz, yüksek kontrast, `Barlow` / `Helvetica Neue` tipografi) tutulmalıdır.
- `.env` dosyası asla commit edilmemelidir; değişken şablonu `.env.example` içinde tutulur.
- Her yeni dosya veya anlamlı değişiklik ayrı bir Git commit'i olarak eklenmelidir.