<script setup lang="ts">
const { user, authReady, logout } = useAuth()
const { favorites } = useUserData()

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
      <h1 class="page-title">HESABIM</h1>
      <p class="subtitle">Siparişlerini ve favorilerini yönetmek için giriş yap.</p>
      <NuxtLink to="/login" class="primary-btn">GİRİŞ YAP</NuxtLink>
    </div>

    <!-- Giriş yapılmışsa -->
    <div v-else class="account-wrap">
      <header class="account-header">
        <div>
          <h1 class="page-title">HESABIM</h1>
          <p class="user-email">{{ user.email }}</p>
        </div>
        <button type="button" class="logout-btn" @click="handleLogout">
          ÇIKIŞ YAP
        </button>
      </header>

      <div class="account-grid">
        <NuxtLink to="/account/favorites" class="account-card">
          <span class="card-title">FAVORİLERİM</span>
          <span class="card-desc">{{ favorites.length }} kayıtlı ürün</span>
          <span class="card-arrow">→</span>
        </NuxtLink>

        <NuxtLink to="/cart" class="account-card">
          <span class="card-title">SEPETİM</span>
          <span class="card-desc">Alışveriş çantanı görüntüle</span>
          <span class="card-arrow">→</span>
        </NuxtLink>

        <NuxtLink to="/" class="account-card">
          <span class="card-title">ALIŞVERİŞE DEVAM ET</span>
          <span class="card-desc">Yeni koleksiyonu keşfet</span>
          <span class="card-arrow">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.account-page {
  min-height: 75vh;
  padding: 120px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.state-box {
  max-width: 420px;
  margin: 60px auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.subtitle {
  font-size: 14px;
  color: #555555;
}

.primary-btn {
  background: #111111;
  color: #ffffff;
  padding: 12px 28px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.account-wrap {
  max-width: 960px;
  margin: 0 auto;
}

.account-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 20px;
  margin-bottom: 36px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.user-email {
  font-size: 13px;
  color: #666666;
  margin-top: 6px;
}

.logout-btn {
  background: transparent;
  border: 1px solid #111111;
  color: #111111;
  padding: 9px 18px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.logout-btn:hover {
  background: #111111;
  color: #ffffff;
}

.account-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.account-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  background: #f5f5f5;
  color: #111111;
  text-decoration: none;
  transition: background 0.2s ease;
}

.account-card:hover {
  background: #ebebeb;
}

.card-title {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.card-desc {
  font-size: 12px;
  color: #555555;
}

.card-arrow {
  margin-top: 12px;
  font-size: 16px;
}

@media (max-width: 768px) {
  .account-page {
    padding: 100px 20px 60px;
  }
  .account-grid {
    grid-template-columns: 1fr;
  }
}
</style>