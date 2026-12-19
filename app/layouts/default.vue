<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const isMenuOpen = ref(false)
const showA11yWidget = ref(true)
</script>

<template>
  <div class="layout-default">
    <!-- Her Zaman Şeffaf Sabit Üst Menü -->
    <header class="site-header">
      <div class="header-left">
        <button class="menu-btn" aria-label="Menü" @click="isMenuOpen = true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <NuxtLink to="/" class="header-logo">
          <svg class="header-emblem" viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="50" y1="10" x2="50" y2="150" />
            <circle cx="50" cy="80" r="36" />
            <path d="M50 10 C70 28, 66 56, 46 72 C28 86, 28 110, 50 110 C64 110, 68 96, 56 88" />
          </svg>
          <span class="logo-text">STRADIVARIUS</span>
        </NuxtLink>
      </div>

      <div class="header-right">
        <NuxtLink to="/search" class="search-box">
          <span>Ne aramak istersin?</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.5" y2="16.5" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/account" class="icon-btn" aria-label="Hesabım">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/account/favorites" class="icon-btn" aria-label="Favoriler">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/cart" class="icon-btn cart-icon" aria-label="Sepet">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 8h12l-1 12H7L6 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span v-if="cartStore.totalItems > 0" class="cart-badge">
            {{ cartStore.totalItems }}
          </span>
        </NuxtLink>
      </div>
    </header>

    <!-- Sol Menü Çekmecesi -->
    <div v-if="isMenuOpen" class="drawer-backdrop" @click="isMenuOpen = false">
      <aside class="menu-drawer" @click.stop>
        <div class="drawer-top">
          <span class="drawer-brand">STRADIVARIUS</span>
          <button class="close-btn" @click="isMenuOpen = false">✕</button>
        </div>
        <nav class="drawer-nav" @click="isMenuOpen = false">
          <NuxtLink to="/">YENİ</NuxtLink>
          <NuxtLink to="/category/kadin-ceket">CEKET & KABAN</NuxtLink>
          <NuxtLink to="/category/pantolon">JEAN</NuxtLink>
          <NuxtLink to="/category/elbise">ELBİSE & PARTİ</NuxtLink>
          <NuxtLink to="/category/triko">TRİKO & KAZAK</NuxtLink>
          <NuxtLink to="/category/ayakkabi">AYAKKABI</NuxtLink>
          <hr class="drawer-sep" />
          <NuxtLink to="/campaigns" class="drawer-sub">KAMPANYALAR</NuxtLink>
          <NuxtLink to="/about" class="drawer-sub">HAKKIMIZDA</NuxtLink>
          <NuxtLink to="/faq" class="drawer-sub">YARDIM / SSS</NuxtLink>
        </nav>
      </aside>
    </div>

    <main class="site-main">
      <slot />
    </main>

    <!-- Sabit Sağ Alt Erişilebilirlik Butonu -->
    <div v-if="showA11yWidget" class="a11y-widget" aria-label="Erişilebilirlik">
      <button class="a11y-icon-btn" title="Erişilebilirlik Menüsü">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="4.2" r="1.8" fill="currentColor" stroke="none" />
          <path d="M5.5 8.8c2.2 1 4.2 1.2 6.5 1.2s4.3-.2 6.5-1.2" />
          <line x1="12" y1="10" x2="12" y2="14.2" />
          <path d="M12 14.2L8.8 19.8" />
          <path d="M12 14.2l3.2 5.6" />
        </svg>
      </button>
      <span class="a11y-divider" />
      <button class="a11y-close-btn" aria-label="Kapat" @click="showA11yWidget = false">
        X
      </button>
    </div>

    <!-- Alt Kayan Kargo Bandı (Marquee) -->
    <div class="marquee-bar">
      <div class="marquee-track">
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
        <span>•</span>
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
        <span>•</span>
        <span>2599 TL ve üzeri siparişlerde ücretsiz kargo **</span>
        <span>•</span>
        <span>Mağazaya ücretsiz kargo</span>
      </div>
    </div>

    <!-- Siyah Büyük Footer -->
    <footer class="site-footer">
      <div class="footer-info-block">
        <div class="footer-weekly">
          <h3 class="footer-sub-heading">WEEKLY NEWS</h3>
          <NuxtLink to="/campaigns" class="footer-underlined">KEŞFET</NuxtLink>
        </div>

        <div class="footer-legal-note">
          <h3 class="footer-sub-heading">YASAL METİN</h3>
          <p>**2599 TL'den itibaren ücretsiz kargo sadece hiçbir indirimin uygulanmadığı yeni koleksiyon ürünlerinde geçerlidir.</p>
        </div>
      </div>

      <!-- 1. Boydan Boya İnce Beyaz Çizgi -->
      <div class="footer-top-line" />

      <div class="footer-seo-block">
        <h3 class="footer-seo-heading">ÇEVRİMİÇİ KADIN GİYİM MAĞAZASI</h3>
        <p class="footer-seo-text">
          <strong>Stradivarius</strong>'taki en son modayı keşfedin. En sevdiğiniz, zarif
          <NuxtLink to="/category/elbise">elbiselerinizi</NuxtLink>,
          <NuxtLink to="/category/pantolon">pantolon</NuxtLink>, rahat
          <NuxtLink to="/category/pantolon">kot pantolon</NuxtLink> ve modern
          <NuxtLink to="/category/ayakkabi">ayakkabılar</NuxtLink>. Stil ve konforu bir araya getiren moda koleksiyonlarımızla gardırobunuzu yenileyin.
        </p>
      </div>

      <!-- 2. Menü Satırı (Üstü ve altı boydan boya çizgili) -->
      <nav class="footer-menu-row">
        <NuxtLink to="/faq">YARDIM</NuxtLink>
        <NuxtLink to="/about">HAKKIMIZDA</NuxtLink>
        <NuxtLink to="/campaigns">HEDİYE KARTI</NuxtLink>
        <NuxtLink to="/contact">BİZİ TAKİP ET</NuxtLink>
        <NuxtLink to="/about">UYGULAMAMIZ</NuxtLink>
        <NuxtLink to="/terms">YASAL</NuxtLink>
        <NuxtLink to="/search">SİTEMAP</NuxtLink>
        <span>TURKEY | TÜRKÇE</span>
      </nav>

      <!-- 3. Dev STRADIVARIUS Logosu -->
      <div class="footer-giant-brand">
        <svg class="brand-emblem" viewBox="0 0 120 180" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M64 14C78 14 82 36 68 58C54 80 30 92 30 116C30 134 45 148 64 148C83 148 96 134 96 116C96 98 83 84 66 84C51 84 42 94 42 106C42 117 50 125 60 125C68 125 74 119 74 111C74 103 68 98 61 98" />
          <path d="M64 14L64 170" />
        </svg>
        <span class="giant-word">STRADIVARIUS</span>
      </div>

      <!-- 4. En Alt İnce Çizgi ve Telif Yazısı -->
      <div class="footer-bottom-copy">
        <p class="footer-copy">© 2026 Stradivarius</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Her zaman şeffaf, beyaz yazı ve ikonlu üst menü */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  z-index: 100;
  background: transparent;
  color: #ffffff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.menu-btn {
  width: 34px;
  height: 34px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  background: transparent;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 22px;
  letter-spacing: 0.08em;
  color: #ffffff;
}

.header-emblem {
  width: 18px;
  height: 28px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.search-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 7px 14px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(8px);
  font-size: 12px;
  color: #ffffff;
  min-width: 185px;
}

.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  color: #ffffff;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #ffffff;
  color: #111111;
  font-size: 10px;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Sol Çekmece */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 200;
}

.menu-drawer {
  width: 320px;
  max-width: 85vw;
  height: 100%;
  background: #ffffff;
  color: #111111;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.drawer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.drawer-brand {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 18px;
  letter-spacing: 0.08em;
}

.close-btn {
  border: none;
  background: none;
  font-size: 18px;
  cursor: pointer;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 18px;
  font-size: 13px;
  letter-spacing: 0.08em;
}

.drawer-sep {
  border: none;
  border-top: 1px solid #eee;
  margin: 8px 0;
}

.drawer-sub {
  font-size: 12px;
  color: #555;
}

/* Sabit Sağ Alt Erişilebilirlik Butonu */
.a11y-widget {
  position: fixed;
  right: 18px;
  bottom: 60px;
  background: #ffffff;
  color: #111111;
  border-radius: 999px;
  box-shadow: 0 3px 16px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 18px;
  z-index: 120;
}

.a11y-icon-btn,
.a11y-close-btn {
  border: none;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  font-weight: 800;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  cursor: pointer;
}

.a11y-divider {
  width: 1px;
  height: 20px;
  background: #cfcfcf;
}

/* Kayan Kargo Bandı */
.marquee-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-top: 1px solid #e5e5e5;
  overflow: hidden;
  white-space: nowrap;
  z-index: 90;
  padding: 8px 0;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: #111111;
}

.marquee-track {
  display: inline-flex;
  gap: 28px;
  animation: scroll-left 28s linear infinite;
}

@keyframes scroll-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* Siyah Footer */
.site-footer {
  background: #000000;
  color: #ffffff;
  padding: 24px 0 44px;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

.footer-info-block {
  max-width: 1120px;
  margin: 0 auto 36px;
  padding: 0 28px;
}

.footer-weekly {
  margin-bottom: 32px;
}

.footer-sub-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.02em;
  margin-bottom: 12px;
  color: #ffffff;
}

.footer-underlined {
  font-size: 12px;
  letter-spacing: 0.08em;
  text-decoration: underline;
  text-underline-offset: 4px;
  color: #ffffff;
}

.footer-legal-note p {
  font-size: 12px;
  color: #e5e5e5;
  line-height: 1.5;
}

/* 1. Boydan Boya İnce Beyaz Çizgi */
.footer-top-line {
  width: 100%;
  border-top: 1px solid rgba(255, 255, 255, 0.55);
  margin-bottom: 36px;
}

.footer-seo-block {
  max-width: 1120px;
  margin: 0 auto 44px;
  padding: 0 28px;
}

.footer-seo-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.03em;
  margin-bottom: 14px;
  color: #ffffff;
}

.footer-seo-text {
  font-size: 13px;
  color: #e5e5e5;
  line-height: 1.6;
}

.footer-seo-text strong {
  font-weight: 700;
  color: #ffffff;
}

.footer-seo-text a {
  text-decoration: underline;
  text-underline-offset: 3px;
  color: #ffffff;
}

/* 2. Menü Satırı */
.footer-menu-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  padding: 18px 36px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: #ffffff;
}

.footer-menu-row a {
  color: #ffffff;
  text-decoration: none;
}

.footer-menu-row a:hover {
  text-decoration: underline;
}

/* 3. Dev STRADIVARIUS Logosu */
.footer-giant-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 1.8vw, 24px);
  padding: 40px 20px 32px;
  width: 100%;
  overflow: hidden;
}

.brand-emblem {
  width: clamp(58px, 8.2vw, 130px);
  height: auto;
  color: #ffffff;
  flex-shrink: 0;
}

.giant-word {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(48px, 11.6vw, 185px);
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 0.9;
  color: #ffffff;
  white-space: nowrap;
}

/* 4. En Alt Telif Alanı */
.footer-bottom-copy {
  width: 100%;
  border-top: 1px solid rgba(255, 255, 255, 0.55);
  padding: 16px 0 8px;
}

.footer-copy {
  text-align: center;
  font-size: 11px;
  color: #ffffff;
}

@media (max-width: 768px) {
  .search-box {
    display: none;
  }
}
</style>