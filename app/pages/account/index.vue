<script setup lang="ts">
const { user, authReady, logout } = useAuth()
const { favorites, profile, saveProfile } = useUserData()

const activeSection = ref<'orders' | 'data' | 'addresses' | 'payments' | 'help' | 'contact'>('data')
const orderTab = ref<'online' | 'store' | 'returns'>('online')

// Düzenleme durumları
const editingPersonal = ref(false)
const editingPhone = ref(false)
const formFirstName = ref('')
const formLastName = ref('')
const formPhone = ref('')
const saving = ref(false)

const displayNameUpper = computed(() => {
  const name = profile.value.firstName || user.value?.displayName || 'KULLANICI'
  return name.toLocaleUpperCase('tr-TR')
})

function openPersonalEdit() {
  formFirstName.value = profile.value.firstName
  formLastName.value = profile.value.lastName
  editingPersonal.value = true
}

async function submitPersonalEdit() {
  saving.value = true
  try {
    await saveProfile({
      firstName: formFirstName.value,
      lastName: formLastName.value
    })
    editingPersonal.value = false
  } finally {
    saving.value = false
  }
}

function openPhoneEdit() {
  formPhone.value = profile.value.phone
  editingPhone.value = true
}

async function submitPhoneEdit() {
  saving.value = true
  try {
    await saveProfile({ phone: formPhone.value })
    editingPhone.value = false
  } finally {
    saving.value = false
  }
}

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
        <div class="welcome-card">
          <div class="welcome-overlay"></div>
          <div class="welcome-text-group">
            <span class="welcome-sub">Merhaba!</span>
            <strong class="welcome-name">{{ displayNameUpper }}</strong>
          </div>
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
            <span>Satın alımlar ve iadeler</span>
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
            <span>İstek listesi</span>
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
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Oturumu kapat</span>
          </button>
        </nav>
      </aside>

      <!-- Sağ İçerik Alanı -->
      <main class="account-content">
        <!-- Verilerim -->
        <template v-if="activeSection === 'data'">
          <h1 class="content-title">VERİLERİM</h1>

          <div class="data-list">
            <!-- E-POSTA -->
            <div class="data-row is-static">
              <div class="data-row-text">
                <span class="data-label">E-POSTA</span>
                <span class="data-value">{{ user.email }}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>

            <!-- ŞİFRE -->
            <div class="data-row is-static">
              <div class="data-row-text">
                <span class="data-label">ŞİFRE</span>
                <span class="data-value">****************</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>

            <!-- TELEFON -->
            <div class="personal-info-section">
              <button
                v-if="!editingPhone"
                type="button"
                class="phone-trigger"
                @click="openPhoneEdit"
              >
                <div class="data-row-text">
                  <span class="data-label">TELEFON</span>
                  <span class="data-value" :class="{ 'is-empty': !profile.phone }">
                    {{ profile.phone || 'Telefon numarası ekle' }}
                  </span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <form v-else class="edit-form" @submit.prevent="submitPhoneEdit">
                <span class="data-label">TELEFON</span>
                <input
                  v-model="formPhone"
                  type="tel"
                  placeholder="+90 5xx xxx xx xx"
                  class="form-input"
                />
                <div class="form-actions">
                  <button type="submit" class="save-btn" :disabled="saving">
                    {{ saving ? 'KAYDEDİLİYOR...' : 'KAYDET' }}
                  </button>
                  <button type="button" class="cancel-btn" @click="editingPhone = false">
                    İPTAL
                  </button>
                </div>
              </form>
            </div>

            <!-- KİŞİSEL BİLGİLER -->
            <div class="personal-info-section">
              <div class="personal-info-head">
                <span class="data-label">KİŞİSEL BİLGİLER</span>
                <button
                  v-if="!editingPersonal"
                  type="button"
                  class="edit-icon-btn"
                  aria-label="Düzenle"
                  @click="openPersonalEdit"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                  </svg>
                </button>
              </div>

              <div v-if="!editingPersonal" class="personal-info-grid">
                <div>
                  <span class="sub-label">İsim</span>
                  <p class="sub-value" :class="{ 'is-empty': !profile.firstName }">
                    {{ profile.firstName || 'Eklenmedi' }}
                  </p>
                </div>
                <div>
                  <span class="sub-label">Soyadları</span>
                  <p class="sub-value" :class="{ 'is-empty': !profile.lastName }">
                    {{ profile.lastName || 'Eklenmedi' }}
                  </p>
                </div>
              </div>

              <form v-else class="edit-form" @submit.prevent="submitPersonalEdit">
                <div class="personal-info-grid">
                  <div>
                    <label class="sub-label">İsim</label>
                    <input
                      v-model="formFirstName"
                      type="text"
                      placeholder="Adınız"
                      class="form-input"
                    />
                  </div>
                  <div>
                    <label class="sub-label">Soyadları</label>
                    <input
                      v-model="formLastName"
                      type="text"
                      placeholder="Soyadınız"
                      class="form-input"
                    />
                  </div>
                </div>
                <div class="form-actions">
                  <button type="submit" class="save-btn" :disabled="saving">
                    {{ saving ? 'KAYDEDİLİYOR...' : 'KAYDET' }}
                  </button>
                  <button type="button" class="cancel-btn" @click="editingPersonal = false">
                    İPTAL
                  </button>
                </div>
              </form>
            </div>

            <!-- BÜLTEN ABONELİĞİ -->
            <button type="button" class="data-row">
              <div class="data-row-text">
                <span class="data-label">BÜLTEN ABONELİĞİ</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          <div class="delete-account-box">
            <button type="button" class="delete-link">Hesabınızı silin</button>
            <p class="delete-desc">
              En STRADIVARIUS olarak gizliliğinizi çok ciddiye alıyoruz ve kişisel verilerinizin korunmasına kararlıyız. Verilerinizi nasıl koruduğumuz ve kullandığımız hakkında daha fazla bilgi edinmek için
              <a href="#" class="privacy-link">Gizlilik Politikamızı</a> inceleyin.
            </p>
          </div>
        </template>

        <!-- Satın alımlar ve iadeler -->
        <template v-else-if="activeSection === 'orders'">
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
  background: url('/images/hesap_görsel.webp') center / cover no-repeat;
  display: flex;
  align-items: flex-end;
  padding: 20px;
  margin-bottom: 18px;
}

.welcome-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78), transparent 60%);
}

.welcome-text-group {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: #ffffff;
}

.welcome-sub {
  font-size: 15px;
  font-weight: 400;
}

.welcome-name {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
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

/* VERİLERİM Listesi */
.data-list {
  display: flex;
  flex-direction: column;
  max-width: 680px;
}

.data-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 20px 0;
  border: none;
  border-bottom: 1px solid #e5e5e5;
  background: transparent;
  color: #111111;
  text-align: left;
  cursor: pointer;
}

.data-row.is-static {
  cursor: default;
}

.phone-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  color: #111111;
  text-align: left;
  cursor: pointer;
}

.data-row-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.data-label {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
}

.data-value {
  font-size: 13px;
  color: #222222;
}

.is-empty {
  color: #888888 !important;
  font-weight: 400 !important;
}

.personal-info-section {
  padding: 22px 0;
  border-bottom: 1px solid #e5e5e5;
}

.personal-info-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.edit-icon-btn {
  border: none;
  background: transparent;
  color: #111111;
  cursor: pointer;
  padding: 2px;
}

.personal-info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.sub-label {
  display: block;
  font-size: 12px;
  color: #666666;
  margin-bottom: 4px;
}

.sub-value {
  font-size: 13px;
  font-weight: 600;
  color: #111111;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cccccc;
  font-size: 13px;
  color: #111111;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #111111;
}

.form-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.save-btn {
  border: none;
  background: #111111;
  color: #ffffff;
  padding: 10px 22px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.save-btn:disabled {
  opacity: 0.6;
}

.cancel-btn {
  border: 1px solid #111111;
  background: transparent;
  color: #111111;
  padding: 9px 18px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.delete-account-box {
  margin-top: 28px;
  max-width: 680px;
}

.delete-link {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 13px;
  font-weight: 500;
  color: #111111;
  cursor: pointer;
  margin-bottom: 12px;
}

.delete-desc {
  font-size: 12px;
  line-height: 1.5;
  color: #666666;
}

.privacy-link {
  color: #111111;
  font-weight: 600;
  text-decoration: underline;
}

/* Siparişler */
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