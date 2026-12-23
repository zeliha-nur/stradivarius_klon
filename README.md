# Stradivarius E-Ticaret Klonu (Nuxt 3 + TypeScript + Firebase)

Web Programlama dersi dönem projesi kapsamında geliştirilmiş, **Nuxt 3 (Vue 3, TypeScript, Pinia)**, **Express (yerel JSON API)** ve **Firebase (Auth & Firestore)** tabanlı modern e-ticaret arayüzü klonu.

## Hedef Site ve Seçim Gerekçesi
- **Hedef Site:** Stradivarius (https://www.stradivarius.com/tr/)
- **Seçim Gerekçesi:** Minimalist, yüksek kontrastlı (siyah/beyaz) tasarım dili, zengin ürün kataloğu, çoklu varyant/galeri yapısı, kategori filtreleme ve kapsamlı kullanıcı hesabı (siparişler, adresler, favoriler, sepet ve çok adımlı ödeme) akışları sayesinde Atomic Design, SSR/SSG/CSR ve veri katmanı gereksinimlerinin tamamını doğal olarak karşılamaktadır.

## Teknoloji Yığını
- **Framework:** Nuxt 3 (Vue 3 `<script setup lang="ts">`)
- **Dil:** TypeScript (`strict: true`)
- **Durum Yönetimi:** Pinia (`stores/cart.ts`) ve `useState` tabanlı composable'lar (`useAuth`, `useUserData`, `useProducts`)
- **Stil:** Scoped CSS (`Barlow` / `Helvetica Neue` tipografi)
- **Backend / Katalog API:** Yerel Express API (`server-api/`) + JSON veri dosyaları
- **Kimlik Doğrulama & Bulut Veritabanı:** Firebase Authentication & Cloud Firestore (5 kök koleksiyon: `users`, `orders`, `addresses`, `favorites`, `carts`)
- **Mimari:** Atomic Design (`atoms/`, `molecules/`, `organisms/`, `layouts/`, `pages/`)

## Özellikler
- **4 Layout Yapısı (`app/layouts/`):** `default`, `auth`, `cart`, `account`
- **3 Route Middleware (`app/middleware/`):**
  - `auth`: Giriş gerektiren hesap ve ödeme sayfalarını korur.
  - `guest`: Giriş yapmış kullanıcıyı `/login` sayfasından `/account` sayfasına yönlendirir.
  - `cart-not-empty`: Sepet boşken `/checkout` sayfasına erişimi engeller.
- **Özel Hata Sayfası:** `app/error.vue` (404 ve genel hata yönetimi).
- **SEO & Erişilebilirlik:** `nuxt.config.ts` varsayılan meta etiketleri, tüm sayfalarda `useSeoMeta`, form/buton/modal bileşenlerinde `aria-label`, `role`, `aria-expanded`, `aria-pressed` ve `aria-hidden` destekleri.
- **Güvenlik:** Firebase yapılandırması `.env` üzerinden okunur, `.env` dosyası `.gitignore` ile hariç tutulur; şablon olarak `.env.example` ve Firestore güvenlik kuralları için `firestore.rules` sağlanır.

## Kurulum ve Çalıştırma

1. **Bağımlılıkları yükleyin:**
   ```bash
   npm install