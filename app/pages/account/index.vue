<script setup lang="ts">
import type { UserAddress } from '~/composables/useUserData'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const { user, authReady, logout } = useAuth()
const { favorites, profile, addresses, saveProfile, saveAddress, deleteAddress } = useUserData()

const activeSection = ref<'orders' | 'data' | 'addresses' | 'payments' | 'help' | 'contact'>('orders')
const orderTab = ref<'online' | 'store' | 'returns'>('online')
const addressTab = ref<'all' | 'address' | 'store' | 'pickup'>('all')

// Profil düzenleme durumları
const editingPersonal = ref(false)
const editingPhone = ref(false)
const formFirstName = ref('')
const formLastName = ref('')
const formPhone = ref('')
const saving = ref(false)

// Adres ekleme / düzenleme durumları
const showAddressForm = ref(false)
const editingAddressId = ref<string | undefined>(undefined)
const addrTitle = ref('')
const addrLine = ref('')
const addrPostal = ref('')
const addrCity = ref('')
const addrType = ref<'address' | 'store' | 'pickup'>('address')
const addrIsBilling = ref(false)
const savingAddress = ref(false)
const showContactModal = ref(false)

const displayNameUpper = computed(() => {
  const name = profile.value.firstName || user.value?.displayName || 'KULLANICI'
  return name.toLocaleUpperCase('tr-TR')
})

const filteredAddresses = computed(() => {
  if (addressTab.value === 'all') return addresses.value
  return addresses.value.filter((a) => a.type === addressTab.value)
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

function openNewAddressForm() {
  editingAddressId.value = undefined
  addrTitle.value = ''
  addrLine.value = ''
  addrPostal.value = ''
  addrCity.value = ''
  addrType.value = 'address'
  addrIsBilling.value = addresses.value.length === 0
  showAddressForm.value = true
}

function openEditAddressForm(addr: UserAddress) {
  editingAddressId.value = addr.id
  addrTitle.value = addr.title
  addrLine.value = addr.addressLine
  addrPostal.value = addr.postalCode
  addrCity.value = addr.city
  addrType.value = addr.type
  addrIsBilling.value = addr.isBilling
  showAddressForm.value = true
}

async function submitAddressForm() {
  if (!addrLine.value.trim() || !addrCity.value.trim()) return
  savingAddress.value = true
  try {
    await saveAddress({
      id: editingAddressId.value,
      title: addrTitle.value.trim() || 'Adres',
      addressLine: addrLine.value.trim(),
      postalCode: addrPostal.value.trim(),
      city: addrCity.value.trim(),
      type: addrType.value,
      isBilling: addrIsBilling.value
    })
    showAddressForm.value = false
  } finally {
    savingAddress.value = false
  }
}

async function handleDeleteAddress(id: string) {
  savingAddress.value = true
  try {
    await deleteAddress(id)
    showAddressForm.value = false
  } finally {
    savingAddress.value = false
  }
}

async function handleLogout() {
  await logout()
  navigateTo('/')
}

useSeoMeta({
  title: 'Hesabım | Stradivarius',
  description: 'Siparişlerinizi, kişisel verilerinizi, kayıtlı adreslerinizi ve istek listenizi Stradivarius hesabınızdan yönetin.'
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

        <nav class="side-nav" aria-label="Hesap menüsü">
          <button
            type="button"
            class="nav-item"
            :class="{ active: activeSection === 'orders' }"
            @click="activeSection = 'orders'"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <span>Ödeme yöntemleri</span>
          </button>

          <NuxtLink to="/account/favorites" class="nav-item">
            <span class="nav-heart-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4" />
              <circle cx="12" cy="17" r="0.6" fill="currentColor" />
            </svg>
            <span>Yardım</span>
          </button>

          <button
            type="button"
            class="nav-item"
            :class="{ active: showContactModal }"
            @click="showContactModal = true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.2-3.6A8 8 0 1 1 21 12z" />
            </svg>
            <span>Temas etmek</span>
          </button>

          <div class="nav-divider"></div>

          <button type="button" class="nav-item" @click="handleLogout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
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
            <div class="data-row is-static">
              <div class="data-row-text">
                <span class="data-label">E-POSTA</span>
                <span class="data-value">{{ user.email }}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>

            <div class="data-row is-static">
              <div class="data-row-text">
                <span class="data-label">ŞİFRE</span>
                <span class="data-value">****************</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>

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
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <form v-else class="edit-form" @submit.prevent="submitPhoneEdit">
                <span class="data-label">TELEFON</span>
                <input
                  v-model="formPhone"
                  type="tel"
                  placeholder="+90 5xx xxx xx xx"
                  aria-label="Telefon numarası"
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

            <div class="personal-info-section">
              <div class="personal-info-head">
                <span class="data-label">KİŞİSEL BİLGİLER</span>
                <button
                  v-if="!editingPersonal"
                  type="button"
                  class="edit-icon-btn"
                  aria-label="Kişisel bilgileri düzenle"
                  @click="openPersonalEdit"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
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
                      aria-label="Adınız"
                      class="form-input"
                    />
                  </div>
                  <div>
                    <label class="sub-label">Soyadları</label>
                    <input
                      v-model="formLastName"
                      type="text"
                      placeholder="Soyadınız"
                      aria-label="Soyadınız"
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

            <button type="button" class="data-row">
              <div class="data-row-text">
                <span class="data-label">BÜLTEN ABONELİĞİ</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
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

        <!-- ADRESLER (Orijinal Stradivarius tasarımı + Firestore) -->
        <template v-else-if="activeSection === 'addresses'">
          <h1 class="content-title">ADRESLER</h1>

          <div class="tabs address-tabs">
            <button
              type="button"
              class="tab-btn"
              :class="{ active: addressTab === 'all' }"
              @click="addressTab = 'all'"
            >
              Tümü
            </button>
            <button
              type="button"
              class="tab-btn"
              :class="{ active: addressTab === 'address' }"
              @click="addressTab = 'address'"
            >
              Adres
            </button>
            <button
              type="button"
              class="tab-btn"
              :class="{ active: addressTab === 'store' }"
              @click="addressTab = 'store'"
            >
              Mağazalar
            </button>
            <button
              type="button"
              class="tab-btn"
              :class="{ active: addressTab === 'pickup' }"
              @click="addressTab = 'pickup'"
            >
              Teslimat noktaları
            </button>
          </div>

          <!-- Adres Ekleme / Düzenleme Formu -->
          <form v-if="showAddressForm" class="address-form-card" @submit.prevent="submitAddressForm">
            <h2 class="form-card-title">
              {{ editingAddressId ? 'ADRESİ DÜZENLE' : 'YENİ ADRES EKLE' }}
            </h2>

            <div class="address-form-grid">
              <div>
                <label class="sub-label">Adres Başlığı (örn. Ev, Yurt)</label>
                <input v-model="addrTitle" type="text" placeholder="Ev / Yurt" aria-label="Adres başlığı" class="form-input" />
              </div>

              <div>
                <label class="sub-label">Tür</label>
                <select v-model="addrType" class="form-input" aria-label="Adres türü">
                  <option value="address">Adres</option>
                  <option value="store">Mağaza</option>
                  <option value="pickup">Teslimat Noktası</option>
                </select>
              </div>
            </div>

            <div>
              <label class="sub-label">Açık Adres *</label>
              <textarea
                v-model="addrLine"
                rows="3"
                required
                placeholder="Mahalle, cadde, sokak, bina ve daire no"
                aria-label="Açık adres"
                class="form-input"
              ></textarea>
            </div>

            <div class="address-form-grid">
              <div>
                <label class="sub-label">Posta Kodu</label>
                <input v-model="addrPostal" type="text" placeholder="77200" aria-label="Posta kodu" class="form-input" />
              </div>
              <div>
                <label class="sub-label">Şehir *</label>
                <input v-model="addrCity" type="text" required placeholder="Yalova" aria-label="Şehir" class="form-input" />
              </div>
            </div>

            <label class="billing-checkbox">
              <input v-model="addrIsBilling" type="checkbox" />
              <span>Fatura adresi olarak kullan</span>
            </label>

            <div class="form-actions">
              <button type="submit" class="save-btn" :disabled="savingAddress">
                {{ savingAddress ? 'KAYDEDİLİYOR...' : 'KAYDET' }}
              </button>
              <button type="button" class="cancel-btn" @click="showAddressForm = false">
                İPTAL
              </button>
              <button
                v-if="editingAddressId"
                type="button"
                class="delete-addr-btn"
                :disabled="savingAddress"
                @click="handleDeleteAddress(editingAddressId)"
              >
                SİL
              </button>
            </div>
          </form>

          <!-- Adres Kartları Listesi -->
          <div v-if="filteredAddresses.length > 0" class="address-list">
            <div v-for="addr in filteredAddresses" :key="addr.id" class="address-card">
              <div class="address-card-left">
                <svg class="address-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
                  <path d="M9 21V12h6v9" />
                </svg>
                <div class="address-details">
                  <p class="address-line">{{ addr.addressLine }}</p>
                  <p class="address-city">
                    {{ addr.postalCode ? `${addr.postalCode} ` : '' }}{{ addr.city }}
                  </p>
                  <span v-if="addr.isBilling" class="billing-badge">FATURA ADRESİ</span>
                </div>
              </div>

              <button
                type="button"
                class="edit-icon-btn"
                aria-label="Adresi düzenle"
                @click="openEditAddressForm(addr)"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                </svg>
              </button>
            </div>
          </div>

          <div v-else-if="!showAddressForm" class="empty-addresses">
            <p class="empty-desc">Bu kategoride henüz kayıtlı adresiniz yok.</p>
          </div>

          <!-- Alt Butonlar -->
          <div class="address-bottom-actions">
            <button type="button" class="pill-btn action-pill" @click="openNewAddressForm">
              ADRES EKLE
            </button>
            <button type="button" class="pill-btn-outline action-pill">
              MAĞAZA ARA
            </button>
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

        <!-- Yardım (Orijinal Stradivarius tasarımı) -->
        <template v-else-if="activeSection === 'help'">
          <div class="help-page-wrap">
            <!-- Üst Banner -->
            <div class="help-hero-banner">
              <div class="help-hero-overlay"></div>
              <h1 class="help-hero-title">YARDIM VE İLETİŞİM TÜRKİYE</h1>
            </div>

            <!-- Sık Sorulan Sorular -->
            <section class="help-section">
              <h2 class="help-section-title">SIK SORULAN SORULAR</h2>
              <div class="faq-list">
                <button type="button" class="faq-row" @click="activeSection = 'orders'">
                  <span>SİPARİŞ TAKİBİ</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
                <button type="button" class="faq-row">
                  <span>GERİ ÖDEMEYİ NE ZAMAN VE NASIL ALACAĞIM?</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </section>

            <!-- Tüm Yardım Konuları -->
            <section class="help-section">
              <h2 class="help-section-title">TÜM YARDIM KONULARI</h2>
              <div class="help-topics-grid">
                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <path d="M6 8h12l-1 12H7L6 8z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                  </svg>
                  <h3 class="topic-title">SİPARİŞ</h3>
                  <ul class="topic-links">
                    <li>SİPARİŞ TAKİBİ</li>
                    <li>SİPARİŞ SORUNLARI</li>
                    <li>HESABIMA MİSAFİR OLARAK SİPARİŞ EKLEME</li>
                  </ul>
                  <button type="button" class="topic-more-btn">DAHA FAZLA GÖR</button>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <rect x="2" y="7" width="13" height="9" />
                    <path d="M15 10h4l3 3v3h-7v-6z" />
                    <circle cx="7" cy="18" r="2" />
                    <circle cx="18" cy="18" r="2" />
                  </svg>
                  <h3 class="topic-title">GÖNDERİ</h3>
                  <ul class="topic-links">
                    <li>SEÇENEKLER, SÜRELER VE GÖNDERİ ÜCRETLERİ</li>
                    <li>BÖLÜNMÜŞ SİPARİŞ NEDİR?</li>
                  </ul>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  <h3 class="topic-title">İADE, GERİ ÖDEME VE DEĞİŞİM</h3>
                  <ul class="topic-links">
                    <li>ÜRÜN İADESİ NASIL YAPILIR?</li>
                    <li>HEDİYE ÇEKİ İLE ALINAN ÜRÜN İADESİ NASIL YAPILIR?</li>
                    <li>GERİ ÖDEMEYİ NE ZAMAN VE NASIL ALACAĞIM?</li>
                  </ul>
                  <button type="button" class="topic-more-btn">DAHA FAZLA GÖR</button>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M16 12h4" />
                  </svg>
                  <h3 class="topic-title">ÖDEME, FİŞ VE FATURA</h3>
                  <ul class="topic-links">
                    <li>ÖDEME YÖNTEMLERİ</li>
                    <li>ÖDEME GÜVENLİĞİ</li>
                    <li>ÖDEME ESNASINDA SORUN YAŞADIM</li>
                  </ul>
                  <button type="button" class="topic-more-btn">DAHA FAZLA GÖR</button>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <rect x="3" y="8" width="18" height="4" />
                    <path d="M5 12v8h14v-8" />
                    <path d="M12 8v12" />
                    <path d="M12 8c-1.5-3-5-3-5-1s3.5 1 5 1z" />
                    <path d="M12 8c1.5-3 5-3 5-1s-3.5 1-5 1z" />
                  </svg>
                  <h3 class="topic-title">HEDİYE SEÇENEKLERİ</h3>
                  <ul class="topic-links">
                    <li>HEDİYE ÇEKİ</li>
                    <li>HEDİYE KARTI</li>
                    <li>HEDİYE PAKETİ</li>
                  </ul>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <path d="M12 2v20" />
                    <path d="M12 5c4 0 5 3 5 5 0 3-5 4-5 7" />
                    <circle cx="12" cy="14" r="3" />
                  </svg>
                  <h3 class="topic-title">STRADİVARİUS'TAN ALIŞVERİŞ</h3>
                  <ul class="topic-links">
                    <li>MAĞAZA BULMA MOTORU</li>
                    <li>BEDEN REHBERİ</li>
                    <li>HEDİYE KARTI İLE ALIŞVERİŞ</li>
                  </ul>
                  <button type="button" class="topic-more-btn">DAHA FAZLA GÖR</button>
                </div>

                <div class="topic-card">
                  <svg class="topic-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>
                  <h3 class="topic-title">HESABIM</h3>
                  <ul class="topic-links">
                    <li>HESAP OLUŞTUR YA DA OTURUM AÇ</li>
                    <li>STRADIVARIUS KİMLİĞİ</li>
                    <li>HESAP YÖNETİMİ</li>
                  </ul>
                  <button type="button" class="topic-more-btn">DAHA FAZLA GÖR</button>
                </div>
              </div>
            </section>

            <!-- İletişim -->
            <section class="help-section">
              <h2 class="help-section-title">TÜRKİYE MÜŞTERİ HİZMETLERİ İLE İLETİŞİME GEÇİN</h2>
              <div class="help-contact-grid">
                <div class="contact-col">
                  <button type="button" class="contact-link-btn">
                    <span>CANLI SOHBET İLE İLETİŞİME GEÇ</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <p class="contact-hours">Bugün şu saatler arasında hizmetinizdeyiz: 10:00 - 18:45</p>
                </div>

                <div class="contact-col">
                  <button type="button" class="contact-link-btn">
                    <span>WHATSAPP İLE İLETİŞİME GEÇ</span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <p class="contact-hours">Tel. 5305520147</p>
                  <p class="contact-hours">Bugün şu saatler arasında hizmetinizdeyiz: 10:00 - 18:45</p>
                  <p class="contact-note">
                    WhatsApp'ı kullanarak
                    <a href="#" class="privacy-link">Gizlilik Politikamızı</a>
                    okuduğunuzu ve anladığınızı onaylarsınız.
                  </p>
                </div>
              </div>
            </section>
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

    <!-- Temas Etmek Modal -->
    <div v-if="showContactModal" class="contact-modal-backdrop" @click.self="showContactModal = false">
      <div class="contact-modal-card" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button
          type="button"
          class="contact-modal-close"
          aria-label="Kapat"
          @click="showContactModal = false"
        >
          ×
        </button>

        <h2 id="contact-modal-title" class="contact-modal-title">HERHANGİ BİR SORUNUZ VAR MI?</h2>

        <div class="contact-modal-block">
          <button type="button" class="contact-action-link">
            <span>CANLI SOHBET İLE İLETİŞİME GEÇ</span>
            <span aria-hidden="true">→</span>
          </button>
          <p class="contact-modal-text">Bugün</p>
          <p class="contact-modal-text">10:00 - 18:45 itibarıyla açığız</p>
        </div>

        <div class="contact-modal-divider"></div>

        <div class="contact-modal-block">
          <button type="button" class="contact-action-link">
            <span>WHATSAPP İLE İLETİŞİME GEÇ</span>
            <span aria-hidden="true">→</span>
          </button>
          <p class="contact-modal-text tel-text">Tel. 5305520147</p>
          <p class="contact-modal-text">Bugün</p>
          <p class="contact-modal-text">10:00 - 18:45 itibarıyla açığız</p>
          <p class="contact-modal-note">
            WhatsApp kullanarak Gizlilik Politikamızı okuduğunu ve anladığını
            <a href="#" class="privacy-link">kabul etmiş olursun</a>
          </p>
        </div>
      </div>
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
  font-family: inherit;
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

.delete-addr-btn {
  margin-left: auto;
  border: none;
  background: transparent;
  color: #b91c1c;
  font-size: 11px;
  font-weight: 700;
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

/* Sekmeler */
.tabs {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 40px;
}

.address-tabs {
  margin-bottom: 28px;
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

/* ADRESLER Kartları ve Formu */
.address-form-card {
  max-width: 640px;
  padding: 24px;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-card-title {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.address-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.billing-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #222222;
  cursor: pointer;
}

.address-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 640px;
}

.address-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  background: #ffffff;
}

.address-card-left {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.address-icon {
  margin-top: 2px;
  flex-shrink: 0;
}

.address-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.address-line {
  font-size: 13px;
  font-weight: 700;
  color: #111111;
  line-height: 1.4;
}

.address-city {
  font-size: 12px;
  color: #555555;
}

.billing-badge {
  display: inline-block;
  margin-top: 6px;
  padding: 3px 6px;
  background: #eeeeee;
  color: #222222;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.04em;
  width: fit-content;
}

.empty-addresses {
  padding: 24px 0 12px;
  max-width: 640px;
}

.address-bottom-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 28px;
  max-width: 640px;
}

.action-pill {
  margin-top: 0 !important;
  flex: 1;
  max-width: 240px;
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

.pill-btn-outline {
  width: 100%;
  max-width: 240px;
  border: 1px solid #111111;
  border-radius: 999px;
  background: #ffffff;
  color: #111111;
  padding: 13px 28px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background 0.2s ease;
}

.pill-btn-outline:hover {
  background: #f5f5f5;
}

.info-box {
  padding: 20px 24px;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
}

/* YARDIM SAYFASI */
.help-page-wrap {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.help-hero-banner {
  position: relative;
  height: 190px;
  border-radius: 6px;
  overflow: hidden;
  background: #7b7b7b url('/images/hesap_görsel.webp') center / cover no-repeat;
  display: flex;
  align-items: center;
  padding: 0 36px;
}

.help-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(120, 120, 120, 0.55);
}

.help-hero-title {
  position: relative;
  z-index: 1;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
}

.help-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.help-section-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
}

.faq-list {
  display: flex;
  flex-direction: column;
}

.faq-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid #ececec;
  background: transparent;
  font-size: 12px;
  font-weight: 500;
  color: #111111;
  text-align: left;
  cursor: pointer;
}

.help-topics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.topic-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 22px 18px;
  border: 1px solid #ececec;
  border-radius: 6px;
  background: #ffffff;
}

.topic-icon {
  color: #111111;
  margin-bottom: 4px;
}

.topic-title {
  font-size: 13px;
  font-weight: 700;
  color: #111111;
}

.topic-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 11px;
  color: #222222;
  line-height: 1.4;
}

.topic-links li {
  cursor: pointer;
}

.topic-links li:hover {
  text-decoration: underline;
}

.topic-more-btn {
  margin-top: auto;
  padding: 0;
  border: none;
  border-bottom: 1.5px solid #111111;
  background: transparent;
  font-size: 10px;
  font-weight: 700;
  color: #111111;
  cursor: pointer;
}

.help-contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  padding-top: 8px;
}

.contact-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 13px;
  font-weight: 700;
  color: #111111;
  cursor: pointer;
  margin-bottom: 4px;
}

.contact-hours {
  font-size: 12px;
  color: #222222;
}

.contact-note {
  font-size: 11px;
  color: #666666;
  margin-top: 2px;
}

/* TEMAS ETMEK MODAL */
.contact-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.contact-modal-card {
  position: relative;
  width: 100%;
  max-width: 460px;
  background: #ffffff;
  border-radius: 10px;
  padding: 44px 36px 36px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.16);
}

.contact-modal-close {
  position: absolute;
  top: 16px;
  right: 18px;
  border: none;
  background: transparent;
  font-size: 26px;
  line-height: 1;
  color: #111111;
  cursor: pointer;
  padding: 2px 6px;
}

.contact-modal-title {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.25;
  color: #111111;
  margin-bottom: 26px;
}

.contact-modal-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.contact-action-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-bottom: 1.5px solid transparent;
  background: transparent;
  padding: 0 0 2px;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #111111;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.contact-action-link:hover {
  border-bottom-color: #111111;
}

.contact-modal-text {
  font-size: 12px;
  color: #222222;
  line-height: 1.4;
}

.tel-text {
  margin-bottom: 6px;
}

.contact-modal-divider {
  height: 1px;
  background: #ececec;
  margin: 22px 0;
}

.contact-modal-note {
  margin-top: 10px;
  font-size: 11px;
  color: #666666;
  line-height: 1.5;
}

@media (max-width: 1100px) {
  .help-topics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .account-page {
    padding: 88px 20px 60px;
  }
  .account-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .address-form-grid {
    grid-template-columns: 1fr;
  }
  .address-bottom-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .action-pill,
  .pill-btn-outline {
    max-width: 100%;
  }
}

@media (max-width: 700px) {
  .help-topics-grid,
  .help-contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>