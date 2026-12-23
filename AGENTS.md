# AGENTS.md — Proje Kuralları ve AI Çalışma Rehberi

Bu dosya, Stradivarius E-Ticaret Klonu (Nuxt 3 + TypeScript + Firebase + Express) projesinde kod üretirken ve düzenlerken uyulacak mimari kuralları ve yapay zeka ajan sınırlarını tanımlar.

## Teknoloji Yığını
- **Framework:** Nuxt 3 (Vue 3 `<script setup lang="ts">`) — Options API kullanılmaz.
- **Dil:** TypeScript (`strict: true`). Tipler merkezi `app/types/` klasöründe tutulur.
- **Durum Yönetimi:** Pinia (`stores/cart.ts`) ve `useState` tabanlı composable'lar (`useAuth`, `useUserData`, `useProducts`).
- **Backend / Veritabanı:** Yerel Express JSON API (`server-api/`) + Firebase Authentication & Cloud Firestore.

## Atomic Design Katman Kuralları
- **Atom (`app/components/atoms/`):** Tek sorumlu, başka bileşene bağımlı olmayan en küçük UI parçası. Store veya API çağrısı içermez.
- **Molecule (`app/components/molecules/`):** Birkaç atomun birleşimi. Yalnızca `prop`/`emit` ile çalışır; store'a doğrudan erişmez.
- **Organism (`app/components/organisms/`):** Bağımsız arayüz bölümü. Gerekirse composable veya store kullanabilir.
- **Template (`app/layouts/`):** Sayfa iskeleti (`default`, `auth`, `cart`, `account`). Veri içermez, yalnızca yerleşim ve slot sağlar.
- **Page (`app/pages/`):** Rotaya karşılık gelir; veriyi çeker ve organism'leri bir araya getirir.
- **Bağımlılık yönü:** Yalnızca yukarı doğrudur (atom → molecule'ü, molecule → organism'i içe aktaramaz).

## Mimari Standartlar
1. **Firestore Koleksiyonları:** 5 ayrı kök koleksiyon kullanılır: `users`, `orders`, `addresses`, `favorites`, `carts`.
2. **Layouts (`app/layouts/`):** 4 layout yapısı korunmalıdır: `default`, `auth`, `cart`, `account`.
3. **Middleware (`app/middleware/`):** 3 route middleware aktif kalmalıdır: `auth`, `guest`, `cart-not-empty`.
4. **Render Modları (`nuxt.config.ts` → `routeRules`):**
   - **SSR:** `/`, `/category/**`, `/product/**`, `/search`, `/brand/**`, `/campaigns`
   - **SSG (Prerender):** `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`
   - **CSR:** `/cart`, `/checkout`, `/account/**`
5. **Hata Yönetimi:** Özel 404 ve genel hata sayfası `app/error.vue` üzerinden yönetilir.

## Kodlama, İsimlendirme ve Git Kuralları
- Tüm yeni sayfalar `useSeoMeta` ile uygun `title` ve `description` içermelidir.
- Tasarım dili Stradivarius minimalizminde (siyah/beyaz, yüksek kontrast, `Barlow` / `Helvetica Neue` tipografi) tutulmalıdır.
- Form, modal ve ikon butonlarında erişilebilirlik etiketleri (`aria-label`, `role`, `aria-expanded`, `aria-pressed`, `aria-hidden`) eklenmelidir.
- Her yeni dosya veya anlamlı değişiklik ayrı bir Git commit'i olarak eklenmelidir.

## Yapılmaması Gerekenler
- Kodda açık **`any`** kullanımı yasaktır; hata yakalamalarda `unknown` ve tip daraltma (type narrowing) kullanılır.
- Options API (`export default { data(), methods: {} }`) kullanılmaz.
- `.env` dosyası veya gizli Firebase/API anahtarları **asla** commit edilmez ve yapay zeka bağlamına yapıştırılmaz; değişken şablonu `.env.example` içinde tutulur.
- Ajan çıktısı çalıştırılıp (`npm run build` / `npm run generate`) test edilmeden commit edilmez.