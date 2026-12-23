<script setup lang="ts">
import { addDoc, collection } from 'firebase/firestore'
import { useCartStore } from '~/stores/cart'

definePageMeta({
  layout: 'cart',
  middleware: ['auth', 'cart-not-empty']
})

useSeoMeta({
  title: 'Ödeme | Stradivarius',
  description: 'Teslimat adresi, kargo seçeneği ve ödeme yönteminizi belirleyerek Stradivarius siparişinizi güvenle tamamlayın.'
})

const cartStore = useCartStore()
const { $firebaseDb } = useNuxtApp()
const { user } = useAuth()

const step = ref<'delivery' | 'address' | 'summary' | 'payment' | 'success'>('delivery')
const searchCity = ref('Yalova')
const showPrivacyModal = ref(false)
const openPolicy = ref<'terms' | 'cancel' | 'distance' | null>(null)
const savingOrder = ref(false)

interface ShippingOption {
  id: string
  title: string
  subtitle: string
  price: number
}

const shippingOptions: ShippingOption[] = [
  { id: 'pickup', title: 'Teslim alma noktası', subtitle: 'Tahmini teslimat: 23 Aralık Çarşamba', price: 80 },
  { id: 'standard', title: 'Standart eve teslim', subtitle: 'Tahmini teslimat: 23 Aralık Çarşamba', price: 89 },
  { id: 'express', title: 'Ekspres eve teslim', subtitle: 'Tahmini teslimat: 22 Aralık Salı', price: 129 },
  { id: 'today', title: 'Bugün adrese teslim', subtitle: 'Yarın gelecek.', price: 169 }
]

const selectedShipping = ref<ShippingOption>(shippingOptions[1]!)

const addressForm = reactive({
  fullName: 'Zeliha Nur İnanç',
  street: '',
  detail: '',
  postalCode: '',
  city: 'Yalova',
  district: '',
  email: user.value?.email || 'zelihanur0919@gmail.com',
  phone: '+90 538 371 37 89'
})
const addressError = ref('')

const paymentMethods = [
  { id: 'card', label: 'Kredi/Banka Kartı' },
  { id: 'troy', label: 'Troy' },
  { id: 'gift', label: 'hediye kartı' },
  { id: 'incard', label: 'IN Card' }
]
const selectedPayment = ref<string | null>(null)

const cardForm = reactive({
  number: '',
  holder: '',
  expiry: '',
  cvv: ''
})
const paymentError = ref('')
const orderNumber = ref('')

const itemsTotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
const grandTotal = computed(() => itemsTotal.value + selectedShipping.value.price)

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}

function selectDelivery(opt: ShippingOption) {
  selectedShipping.value = opt
  step.value = 'address'
}

function submitAddress() {
  if (!addressForm.street.trim() || !addressForm.postalCode.trim() || !addressForm.district.trim()) {
    addressError.value = 'Lütfen zorunlu (*) alanları doldurun.'
    return
  }
  addressError.value = ''
  step.value = 'summary'
}

async function confirmPayment() {
  if (!selectedPayment.value) {
    paymentError.value = 'Lütfen bir ödeme yöntemi seçin.'
    return
  }
  if (!cardForm.number.trim() || !cardForm.holder.trim() || !cardForm.expiry.trim() || !cardForm.cvv.trim()) {
    paymentError.value = 'Lütfen tüm kart bilgilerini eksiksiz doldurun.'
    return
  }

  paymentError.value = ''
  savingOrder.value = true
  const generatedOrderNumber = `STR-${Math.floor(100000 + Math.random() * 900000)}`

  try {
    await addDoc(collection($firebaseDb, 'orders'), {
      orderNumber: generatedOrderNumber,
      userId: user.value?.uid || 'guest',
      userEmail: user.value?.email || addressForm.email,
      items: cartStore.items.map((item) => ({ ...item })),
      shipping: { ...selectedShipping.value },
      address: { ...addressForm },
      paymentMethod: selectedPayment.value,
      itemsTotal: itemsTotal.value,
      grandTotal: grandTotal.value,
      status: 'Hazırlanıyor',
      createdAt: new Date().toISOString()
    })

    orderNumber.value = generatedOrderNumber
    cartStore.clearCart()
    step.value = 'success'
  } catch (err) {
    console.error('Sipariş kaydedilirken hata:', err)
    paymentError.value = 'Sipariş kaydedilemedi. Lütfen tekrar deneyin.'
  } finally {
    savingOrder.value = false
  }
}
</script>

<template>
  <section class="checkout-page">
    <!-- ADIM 1 & 2: HARİTA ARKA PLANLI TESLİMAT / ADRES -->
    <div v-if="step === 'delivery' || step === 'address'" class="map-stage">
      <iframe
        class="map-bg-iframe"
        :src="`https://maps.google.com/maps?q=${encodeURIComponent(step === 'address' ? addressForm.city : searchCity || 'Yalova')}&t=&z=13&ie=UTF8&iwloc=&output=embed`"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="Teslimat Haritası"
      />

      <div class="map-card">
        <template v-if="step === 'delivery'">
          <h1 class="stage-title">NEREYE TESLİM EDİLMESİNİ İSTERSİNİZ?</h1>

          <div class="map-search-box">
            <span aria-hidden="true">⌕</span>
            <input
              v-model="searchCity"
              type="text"
              placeholder="Adres veya posta kodu girin"
              aria-label="Adres veya posta kodu ara"
            />
          </div>

          <p class="group-label">EVE TESLİMAT</p>
          <div class="shipping-list">
            <button
              v-for="opt in shippingOptions"
              :key="opt.id"
              type="button"
              class="shipping-option"
              @click="selectDelivery(opt)"
            >
              <div>
                <p class="opt-title">{{ opt.title }}</p>
                <p class="opt-sub">{{ opt.subtitle }}</p>
              </div>
              <span class="opt-price">{{ formatPrice(opt.price) }}</span>
            </button>
          </div>
        </template>

        <template v-else>
          <h1 class="stage-title">ADRES EKLE</h1>
          <div class="selected-ship-row">
            <span>{{ selectedShipping.subtitle }}</span>
            <strong>{{ formatPrice(selectedShipping.price) }}</strong>
          </div>

          <form class="address-form" @submit.prevent="submitAddress">
            <input
              v-model="addressForm.street"
              type="text"
              placeholder="Sokak adı ve numarası*"
              aria-label="Sokak adı ve numarası"
              class="line-input full"
            />
            <div class="two-col">
              <input
                v-model="addressForm.detail"
                type="text"
                placeholder="Zemin, kapı veya diğer"
                aria-label="Daire veya kapı detayı"
                class="line-input"
              />
              <input
                v-model="addressForm.postalCode"
                type="text"
                placeholder="Posta kodu*"
                aria-label="Posta kodu"
                class="line-input"
              />
            </div>
            <div class="two-col">
              <select v-model="addressForm.city" class="line-input" aria-label="Şehir seçin">
                <option value="Yalova">Yalova</option>
                <option value="Aydın">Aydın</option>
                <option value="İstanbul">İstanbul</option>
                <option value="Ankara">Ankara</option>
                <option value="İzmir">İzmir</option>
              </select>
              <input
                v-model="addressForm.district"
                type="text"
                placeholder="Bölge / İlçe*"
                aria-label="Bölge veya ilçe"
                class="line-input"
              />
            </div>
            <p v-if="addressError" class="err-text" role="alert">{{ addressError }}</p>
            <p class="req-note">* Zorunlu alanlar</p>
            <button type="submit" class="black-btn">BURAYA GÖNDER</button>
          </form>
        </template>
      </div>
    </div>

    <!-- ADIM 3: ÖZET -->
    <div v-else-if="step === 'summary'" class="two-col-layout">
      <div class="left-col">
        <h1 class="page-title">ÖZET</h1>

        <div class="summary-section">
          <h2 class="sec-label">TESLİMAT</h2>
          <p class="addr-name">{{ addressForm.fullName }}</p>
          <p class="addr-text">
            {{ addressForm.street }} {{ addressForm.detail }}, {{ addressForm.postalCode }} {{ addressForm.district }} / {{ addressForm.city }}
          </p>
          <div class="delivery-price-row">
            <span>{{ selectedShipping.title }}</span>
            <span>{{ formatPrice(selectedShipping.price) }}</span>
          </div>
          <div class="mini-products-box">
            <p class="mini-date">{{ selectedShipping.subtitle }}</p>
            <div class="mini-thumbs">
              <img v-for="item in cartStore.items" :key="item.productId + item.size" :src="item.image" :alt="item.title" />
            </div>
          </div>
        </div>

        <div class="summary-section">
          <h2 class="sec-label">BİLGİLER</h2>
          <p class="addr-text">{{ addressForm.email }}</p>
          <p class="addr-text">{{ addressForm.phone }}</p>
        </div>
      </div>

      <aside class="right-box">
        <h2 class="box-title">SİPARİŞİN</h2>
        <div class="box-row">
          <span>{{ cartStore.totalItems }} ürün</span>
          <span>{{ formatPrice(itemsTotal) }}</span>
        </div>
        <div class="box-row">
          <span>{{ selectedShipping.title }}</span>
          <span>{{ formatPrice(selectedShipping.price) }}</span>
        </div>
        <div class="box-total">
          <span><strong>TOPLAM</strong> <small>Vergiler dahil</small></span>
          <strong>{{ formatPrice(grandTotal) }}</strong>
        </div>
        <p class="policy-text">
          Devam ederek
          <button type="button" class="inline-link" @click="showPrivacyModal = true">Satın Alma Koşulları'nı</button>
          okuduğunuzu ve kabul ettiğinizi beyan edersiniz.
        </p>
        <button type="button" class="black-btn" @click="step = 'payment'">
          SİPARİŞİ ONAYLA
        </button>
      </aside>
    </div>

    <!-- ADIM 4: ÖDEME YÖNTEMİ -->
    <div v-else-if="step === 'payment'" class="two-col-layout">
      <div class="left-col">
        <h1 class="page-title">ÖDEME YÖNTEMİNİZİ SEÇİN</h1>
        <p class="sec-label">NEW PAYMENT METHOD</p>

        <div class="payment-grid">
          <button
            v-for="m in paymentMethods"
            :key="m.id"
            type="button"
            class="pay-card"
            :class="{ active: selectedPayment === m.id }"
            :aria-pressed="selectedPayment === m.id"
            @click="selectedPayment = m.id; paymentError = ''"
          >
            {{ m.label }}
          </button>
        </div>

        <div v-if="selectedPayment" class="card-details">
          <h2 class="sec-label">ENTER YOUR CARD DETAILS</h2>
          <input
            v-model="cardForm.number"
            type="text"
            placeholder="Kart numarası*"
            aria-label="Kart numarası"
            class="line-input full"
          />
          <input
            v-model="cardForm.holder"
            type="text"
            placeholder="Kart sahibi*"
            aria-label="Kart sahibi adı"
            class="line-input full"
          />
          <div class="two-col">
            <input
              v-model="cardForm.expiry"
              type="text"
              placeholder="Son kullanma tarihi (AA/YY)*"
              aria-label="Son kullanma tarihi"
              class="line-input"
            />
            <input
              v-model="cardForm.cvv"
              type="text"
              placeholder="CVV numarası*"
              aria-label="CVV güvenlik kodu"
              class="line-input"
            />
          </div>
          <p v-if="paymentError" class="err-text" role="alert">{{ paymentError }}</p>
        </div>
      </div>

      <aside class="right-box">
        <div class="box-row">
          <span>Ürün</span>
          <span>{{ formatPrice(itemsTotal) }}</span>
        </div>
        <div class="box-row">
          <span>Gönderi</span>
          <span>{{ formatPrice(selectedShipping.price) }}</span>
        </div>
        <div class="box-total">
          <strong>TOPLAM</strong>
          <strong>{{ formatPrice(grandTotal) }}</strong>
        </div>
        <button type="button" class="black-btn" :disabled="savingOrder" @click="confirmPayment">
          {{ savingOrder ? 'İŞLENİYOR...' : 'ÖDEMEYİ ONAYLA' }}
        </button>
      </aside>
    </div>

    <!-- ADIM 5: SİPARİŞ ONAYI -->
    <div v-else class="success-box">
      <div class="success-check" aria-hidden="true">✓</div>
      <h1 class="page-title">SİPARİŞİNİZ ALINDI</h1>
      <p class="success-sub">Sipariş numaranız: <strong>{{ orderNumber }}</strong></p>
      <NuxtLink to="/" class="black-btn success-btn">ALIŞVERİŞE DEVAM ET</NuxtLink>
    </div>

    <!-- GİZLİLİK POLİTİKASI MODALI -->
    <div v-if="showPrivacyModal" class="modal-backdrop" @click="showPrivacyModal = false">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="privacy-modal-title" @click.stop>
        <button type="button" class="modal-close" aria-label="Kapat" @click="showPrivacyModal = false">×</button>
        <h2 id="privacy-modal-title" class="modal-title">GİZLİLİK POLİTİKASI</h2>

        <div class="modal-acc">
          <button
            type="button"
            class="acc-btn"
            :aria-expanded="openPolicy === 'terms'"
            @click="openPolicy = openPolicy === 'terms' ? null : 'terms'"
          >
            <span>ALIŞVERİŞ KURAL VE KOŞULLARI</span><span aria-hidden="true">{{ openPolicy === 'terms' ? '−' : '+' }}</span>
          </button>
          <p v-if="openPolicy === 'terms'" class="acc-body">Eğitim amaçlı simülasyon siparişidir; gerçek ödeme alınmaz.</p>
        </div>
        <div class="modal-acc">
          <button
            type="button"
            class="acc-btn"
            :aria-expanded="openPolicy === 'cancel'"
            @click="openPolicy = openPolicy === 'cancel' ? null : 'cancel'"
          >
            <span>İPTAL POLİTİKASI</span><span aria-hidden="true">{{ openPolicy === 'cancel' ? '−' : '+' }}</span>
          </button>
          <p v-if="openPolicy === 'cancel'" class="acc-body">30 gün içinde ücretsiz iptal ve iade hakkınız bulunur.</p>
        </div>
        <div class="modal-acc">
          <button
            type="button"
            class="acc-btn"
            :aria-expanded="openPolicy === 'distance'"
            @click="openPolicy = openPolicy === 'distance' ? null : 'distance'"
          >
            <span>UZAKTAN SATIŞ SÖZLEŞMESİ</span><span aria-hidden="true">{{ openPolicy === 'distance' ? '−' : '+' }}</span>
          </button>
          <p v-if="openPolicy === 'distance'" class="acc-body">Tüm koşullar tüketici mevzuatına uygun şekilde simüle edilir.</p>
        </div>

        <button type="button" class="black-btn modal-ok" @click="showPrivacyModal = false">ONAYLA</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.checkout-page {
  min-height: 70vh;
}

.map-stage {
  position: relative;
  padding: 28px;
  min-height: 600px;
  overflow: hidden;
  border: 1px solid #ececec;
}

.map-bg-iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  z-index: 0;
}

.map-card {
  position: relative;
  z-index: 1;
  background: #ffffff;
  max-width: 470px;
  padding: 28px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.14);
}

.stage-title {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 18px;
}

.map-search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #d4d4d4;
  padding: 10px 12px;
  margin-bottom: 20px;
}

.map-search-box input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 13px;
}

.group-label,
.sec-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin-bottom: 12px;
}

.shipping-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.shipping-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  border: 1px solid #ececec;
  background: #ffffff;
  padding: 14px;
  cursor: pointer;
}

.shipping-option:hover {
  border-color: #111111;
}

.opt-title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 2px;
}

.opt-sub {
  font-size: 11px;
  color: #666666;
}

.opt-price {
  font-size: 13px;
  font-weight: 600;
}

.selected-ship-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  padding-bottom: 16px;
  margin-bottom: 16px;
  border-bottom: 1px solid #ececec;
}

.address-form,
.card-details {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.line-input {
  border: none;
  border-bottom: 1px solid #999999;
  padding: 10px 0;
  font-size: 13px;
  outline: none;
  background: transparent;
}

.line-input.full {
  width: 100%;
}

.err-text {
  color: #e60023;
  font-size: 12px;
}

.req-note {
  font-size: 11px;
  color: #777777;
}

.black-btn {
  width: 100%;
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 14px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  text-decoration: none;
  text-align: center;
  display: inline-block;
}

.black-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.two-col-layout {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 48px;
  align-items: flex-start;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 24px;
}

.summary-section {
  border-bottom: 1px solid #ececec;
  padding-bottom: 20px;
  margin-bottom: 20px;
}

.addr-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.addr-text {
  font-size: 12px;
  color: #555555;
  margin-bottom: 8px;
}

.delivery-price-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 12px;
}

.mini-products-box {
  border: 1px solid #dcdcdc;
  padding: 14px;
}

.mini-date {
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 10px;
}

.mini-thumbs {
  display: flex;
  gap: 8px;
}

.mini-thumbs img {
  width: 44px;
  height: 58px;
  object-fit: cover;
  background: #f0f0f0;
}

.right-box {
  background: #f7f7f7;
  padding: 24px;
}

.box-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 16px;
}

.box-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 10px;
}

.box-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px solid #e0e0e0;
  padding-top: 14px;
  margin: 14px 0 18px;
  font-size: 18px;
}

.policy-text {
  font-size: 11px;
  color: #555555;
  line-height: 1.5;
  margin-bottom: 16px;
}

.inline-link {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 11px;
  font-weight: 700;
  text-decoration: underline;
  cursor: pointer;
}

.payment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 28px;
}

.pay-card {
  border: 1px solid #d4d4d4;
  background: #ffffff;
  padding: 22px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.pay-card.active {
  border-color: #000000;
  border-width: 2px;
}

.success-box {
  max-width: 440px;
  margin: 60px auto;
  text-align: center;
}

.success-check {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #000000;
  color: #ffffff;
  font-size: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.success-sub {
  font-size: 14px;
  color: #444444;
  margin-bottom: 28px;
}

.success-btn {
  max-width: 260px;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-card {
  position: relative;
  background: #ffffff;
  width: 440px;
  max-width: 92vw;
  padding: 36px 28px 28px;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 16px;
  border: none;
  background: transparent;
  font-size: 24px;
  cursor: pointer;
}

.modal-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
}

.modal-acc {
  border-top: 1px solid #ececec;
}

.acc-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border: none;
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.acc-body {
  font-size: 12px;
  color: #555555;
  padding-bottom: 14px;
}

.modal-ok {
  margin-top: 20px;
}

@media (max-width: 900px) {
  .two-col-layout {
    grid-template-columns: 1fr;
  }
  .payment-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>