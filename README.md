# Stradivarius E-Ticaret Klonu (Nuxt 3 + Firebase)

Web Programlama dersi dönem projesi kapsamında geliştirilmiş, Nuxt 3 (Vue 3, TypeScript, Pinia) ve Firebase Firestore tabanlı modern e-ticaret arayüzü klonu.

## Özellikler

- **Firebase Auth & Firestore Entegrasyonu:** Kullanıcı giriş/kayıt işlemleri ve 5 ayrı kök koleksiyon (`users`, `orders`, `addresses`, `favorites`, `carts`).
- **4 Layout Yapısı:** `default`, `auth`, `cart`, `account`.
- **3 Route Middleware:**
  - `auth`: Giriş gerektiren hesap ve ödeme sayfalarını korur.
  - `guest`: Giriş yapmış kullanıcıyı `/login` sayfasından `/account` sayfasına yönlendirir.
  - `cart-not-empty`: Sepet boşken `/checkout` sayfasına erişimi engeller.
- **Hibrit Render Stratejisi (`routeRules`):**
  - **SSR:** `/`, `/category/**`, `/product/**`, `/search`, `/brand/**`, `/campaigns`
  - **SSG (Prerender):** `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`
  - **CSR:** `/cart`, `/checkout`, `/account/**`
- **Özel Hata Sayfası:** `app/error.vue` (404 ve genel hata yönetimi).
- **Durum Yönetimi:** Pinia (`stores/cart.ts`) ve `useState` tabanlı composable'lar (`useAuth`, `useUserData`, `useProducts`).

## Kurulum ve Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install