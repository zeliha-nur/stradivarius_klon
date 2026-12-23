<script setup lang="ts">
const { user, authReady, logout } = useAuth()
const { favorites } = useUserData()

const activeSection = ref<'orders' | 'data' | 'addresses' | 'payments' | 'help' | 'contact'>('orders')
const orderTab = ref<'online' | 'store' | 'returns'>('online')

const displayName = computed(() => {
  if (user.value?.displayName) return user.value.displayName
  const emailName = user.value?.email?.split('@')[0] ?? 'Kullanıcı'
  return emailName.charAt(0).toUpperCase() + emailName.slice(1)
})

async function handleLogout() {
  await logout()
  navigateTo('/')
}

useSeoMeta({
  title: 'Hesabım | Stradivarius'
})
</script>

<template>
  <section class="account-page">
    <div v-if="!authReady" class="state-box">
      Yükleniyor...
    </div>

    <!-- Giriş yapılmamışsa -->
    <div v-else-if="!user" class="state-box">
      <h1 class="empty-title">HESABIM</h1>
      <p class="empty-desc">Siparişlerini ve favorilerini yönetmek için giriş yap.</p>
      <NuxtLink to="/login" class="pill-btn">GİRİŞ YAP</NuxtLink>
    </div>

    <!-- Orijinal 2 Sütunlu Hesabım Düzeni -->
    <div v-else class="account-layout">
      <!-- Sol Menü -->
      <aside class="account-sidebar">
        <!-- Üst Karşılama Kartı -->
        <div class="welcome-card">
          <div class="welcome-overlay"></div>
          <p class="welcome-text">
            Merhaba, <strong>{{ displayName }}</strong>
          </p>
        </div>

        <nav class="side-nav">
          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'orders' }"
            @click="activeSection = 'orders'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
              <path d="M3 8l9 5 9-5" />
              <path d="M12 13v8" />
            </svg>
            <span>Sipariş ve iadeler</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'data' }"
            @click="activeSection = 'data'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <span>Verilerim</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'addresses' }"
            @click="activeSection = 'addresses'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z" />
              <path d="M9 3v15" />
              <path d="M15 6v15" />
            </svg>
            <span>Adresler</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'payments' }"
            @click="activeSection = 'payments'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <span>Ödeme yöntemleri</span>
          </button>

          <NuxtLink to="/account/favorites" class="nav-item">
            <span class="nav-heart-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
              </svg>
              <span v-if="favorites.length > 0" class="fav-count-mini">{{ favorites.length }}</span>
            </span>
            <span>Wishlist</span>
          </NuxtLink>

          <div class="nav-divider"></div>

          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'help' }"
            @click="activeSection = 'help'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" />
              <circle cx="12" cy="17" r="0.6" fill="currentColor" />
            </svg>
            <span>Yardım</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'contact' }"
            @click="activeSection = 'contact'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.2-3.6A8 8 0 1 1 21 12z" />
            </svg>
            <span>Temas etmek</span>
          </button>

          <div class="nav-divider"></div>

          <button type="button" class="nav-item" @click="handleLogout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 3v9" />
              <path d="M6.8 6.8a8 8 0 1 0 10.4 0" />
            </svg>
            <span>Oturumu kapat</span>
          </button>
        </nav>
      </aside>

      <!-- Sağ İçerik Alanı -->
      <main class="account-content">
        <!-- Sipariş ve iadeler -->
        <template v-if="activeSection === 'orders'">
          <h1 class="content-title">SİPARİŞ VE İADELER</h1>

          <div class="tabs">
            <button
              type="button"
              class="tab-btn"
              :class="{ active: orderTab === 'online' }"
              @click="orderTab = 'online'"
            >
              Online
            </button>
            <button
              type="button"
              class="tab-btn"
              :class="{ active: orderTab === 'store' }"
              @click="orderTab = 'store'"
            >
              Mağazada
            </button>
            <button
              type="button"
              class="tab-btn"
              :class="{ active: orderTab === 'returns' }"
              @click="orderTab = 'returns'"
            >
              İadeler
            </button>
          </div>

          <div class="empty-orders">
            <h2 class="empty-title">ALIŞVERİŞİNİZ YOK!</h2>
            <p class="empty-desc">
              Siparişini bulamıyorsan, alışverişi misafir olarak yapmış olabilirsin.
            </p>
            <button type="button" class="pill-btn">SİPARİŞİ BUL</button>
          </div>
        </template>

        <!-- Verilerim -->
        <template v-else-if="activeSection === 'data'">
          <h1 class="content-title">VERİLERİM</h1>
          <div class="info-box">
            <p><strong>Ad Soyad:</strong> {{ displayName }}</p>
            <p><strong>E-posta:</strong> {{ user.email }}</p>
          </div>
        </template>

        <!-- Adresler -->
        <template v-else-if="activeSection === 'addresses'">
          <h1 class="content-title">ADRESLER</h1>
          <div class="empty-orders">
            <h2 class="empty-title">KAYITLI ADRESİNİZ YOK</h2>
            <p class="empty-desc">Hızlı teslimat için yeni bir adres ekleyebilirsin.</p>
            <button type="button" class="pill-btn">YENİ ADRES EKLE</button>
          </div>
        </template>

        <!-- Ödeme yöntemleri -->
        <template v-else-if="activeSection === 'payments'">
          <h1 class="content-title">ÖDEME YÖNTEMLERİ</h1>
          <div class="empty-orders">
            <h2 class="empty-title">KAYITLI KARTINIZ YOK</h2>
            <p class="empty-desc">Ödeme işlemini hızlandırmak için kart ekleyebilirsin.</p>
          </div>
        </template>

        <!-- Yardım -->
        <template v-else-if="activeSection === 'help'">
          <h1 class="content-title">YARDIM</h1>
          <div class="info-box">
            <p>Kargo, iade ve sipariş süreçleri hakkında sıkça sorulan sorulara buradan ulaşabilirsin.</p>
          </div>
        </template>

        <!-- Temas etmek -->
        <template v-else-if="activeSection === 'contact'">
          <h1 class="content-title">TEMAS ETMEK</h1>
          <div class="info-box">
            <p>Müşteri hizmetleriyle iletişime geçmek için bize yazabilirsin.</p>
          </div>
        </template>
      </main>
    </div>
  </section>
</template>

<style scoped>
.account-page {
  min-height: 80vh;
  padding: 96px 48px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.state-box {
  max-width: 420px;
  margin: 80px auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.account-layout {
  display: grid;
  grid-template-columns: 310px minmax(0, 1fr);
  gap: 72px;
  max-width: 1320px;
  margin: 0 auto;
}

/* Sol Menü */
.welcome-card {
  position: relative;
  height: 220px;
  border-radius: 6px;
  overflow: hidden;
  background: linear-gradient(135deg, #0b0b0b 0%, #26211c 50%, #090909 100%);
  display: flex;
  align-items: flex-end;
  padding: 18px 20px;
  margin-bottom: 18px;
}

.welcome-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent 60%);
}

.welcome-text {
  position: relative;
  z-index: 1;
  color: #ffffff;
  font-size: 16px;
  font-weight: 400;
}

.welcome-text strong {
  font-weight: 700;
}

.side-nav {
  display: flex;
  flex-direction: column;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 8px;
  border: none;
  background: transparent;
  color: #111111;
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.nav-item:hover {
  opacity: 0.65;
}

.nav-item.active {
  font-weight: 700;
}

.nav-heart-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fav-count-mini {
  position: absolute;
  font-size: 8px;
  font-weight: 700;
  top: 5px;
  color: #111111;
}

.nav-divider {
  height: 1px;
  background: #ececec;
  margin: 6px 0;
}

/* Sağ İçerik */
.account-content {
  padding-top: 4px;
}

.content-title {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 24px;
}

.tabs {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 72px;
}

.tab-btn {
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  padding: 0 0 6px;
  font-size: 13px;
  font-weight: 600;
  color: #666666;
  cursor: pointer;
}

.tab-btn.active {
  color: #111111;
  border-bottom-color: #111111;
}

.empty-orders {
  max-width: 440px;
  margin: 40px auto 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.empty-desc {
  font-size: 13px;
  color: #333333;
  line-height: 1.5;
}

.pill-btn {
  margin-top: 18px;
  width: 100%;
  max-width: 300px;
  border: none;
  border-radius: 999px;
  background: #000000;
  color: #ffffff;
  padding: 14px 28px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.pill-btn:hover {
  opacity: 0.85;
}

.info-box {
  padding: 20px 24px;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
}

@media (max-width: 900px) {
  .account-page {
    padding: 88px 20px 60px;
  }
  .account-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .tabs {
    margin-bottom: 40px;
  }
}
</style>