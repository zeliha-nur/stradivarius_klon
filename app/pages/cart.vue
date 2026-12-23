<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

definePageMeta({
  layout: 'cart'
})

useSeoMeta({
  title: 'Sepetim | Stradivarius',
  description: 'Alışveriş sepetinizdeki ürünleri inceleyin, adet güncelleyin ve siparişinizi güvenle tamamlayın.'
})

const cartStore = useCartStore()
const { isLoggedIn } = useAuth()
const FREE_SHIPPING_LIMIT = 2599

const checkoutTarget = computed(() =>
  isLoggedIn.value ? '/checkout' : '/login?redirect=/checkout'
)

const subtotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

const remainingForFreeShipping = computed(() =>
  Math.max(0, FREE_SHIPPING_LIMIT - subtotal.value)
)

const shippingProgress = computed(() =>
  Math.min(100, (subtotal.value / FREE_SHIPPING_LIMIT) * 100)
)

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}

function decreaseQty(productId: string, size: string, color: string) {
  const item = cartStore.items.find(
    (i) => i.productId === productId && i.size === size && i.color === color
  )
  if (!item) return
  if (item.quantity > 1) {
    item.quantity--
  } else {
    removeItem(productId, size, color)
  }
}

function increaseQty(productId: string, size: string, color: string) {
  const item = cartStore.items.find(
    (i) => i.productId === productId && i.size === size && i.color === color
  )
  if (item) item.quantity++
}

function removeItem(productId: string, size: string, color: string) {
  cartStore.removeItem(productId, color, size)
}
</script>

<template>
  <section class="cart-page">
    <!-- BOŞ SEPET -->
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <h1 class="page-heading">SEPETİN BOŞ</h1>

      <div class="login-promo-card">
        <h2 class="promo-title">ALIŞVERİŞ DENEYİMİNİZİ İYİLEŞTİRİN</h2>
        <ul class="promo-list">
          <li>✓ Sepetine istediğin cihazdan eriş</li>
          <li>✓ Favorilerini istek listesine kaydet</li>
          <li>✓ Daha hızlı alışveriş ve sipariş takip imkanı</li>
        </ul>
        <NuxtLink to="/login" class="promo-btn">
          GİRİŞ YAP VEYA KAYDOL
        </NuxtLink>
      </div>

      <div class="wishlist-preview">
        <NuxtLink to="/account/favorites" class="wishlist-heading">
          İSTEK LİSTESİ (1) →
        </NuxtLink>
        <div class="wishlist-placeholder-card" />
      </div>
    </div>

    <!-- DOLU SEPET -->
    <div v-else class="filled-cart">
      <h1 class="page-heading">SEPETİN ({{ cartStore.totalItems }})</h1>

      <div class="cart-grid">
        <!-- Sol: Ürünler -->
        <div class="items-col">
          <article
            v-for="item in cartStore.items"
            :key="`${item.productId}-${item.size}-${item.color}`"
            class="cart-item"
          >
            <img :src="item.image" :alt="item.title" class="item-image" />

            <div class="item-details">
              <div class="item-top-row">
                <h2 class="item-title">{{ item.title }}</h2>
                <div class="item-actions">
                  <button type="button" class="action-icon" aria-label="Favorilere taşı">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                      <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    class="action-icon"
                    aria-label="Ürünü sil"
                    @click="removeItem(item.productId, item.size, item.color)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M8 6V4h8v2M19 6l-1 14H6L5 6" />
                    </svg>
                  </button>
                </div>
              </div>

              <p class="item-variant">
                <span class="variant-size">{{ item.size }}</span>
                <span class="variant-sep"> | </span>
                <span class="variant-color">{{ item.color }}</span>
              </p>

              <p class="item-price">{{ formatPrice(item.price) }}</p>

              <div class="qty-control">
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Adedi azalt"
                  @click="decreaseQty(item.productId, item.size, item.color)"
                >
                  −
                </button>
                <span class="qty-val">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="qty-btn"
                  aria-label="Adedi artır"
                  @click="increaseQty(item.productId, item.size, item.color)"
                >
                  +
                </button>
              </div>
            </div>
          </article>
        </div>

        <!-- Sağ: Özet -->
        <aside class="summary-col">
          <div class="summary-box">
            <h2 class="summary-title">ÖZET</h2>

            <div class="summary-row">
              <span>{{ cartStore.totalItems }} ürün</span>
              <span>{{ formatPrice(subtotal) }}</span>
            </div>

            <div class="free-store-banner">
              Mağazaya ücretsiz teslimat
            </div>

            <div class="summary-total-row">
              <div>
                <strong class="total-label">TOPLAM</strong>
                <span class="tax-note"> Vergiler dahil</span>
              </div>
              <strong class="total-amount">{{ formatPrice(subtotal) }}</strong>
            </div>

            <NuxtLink :to="checkoutTarget" class="checkout-btn">
              SİPARİŞİ İŞLEME KOY
            </NuxtLink>
          </div>

          <div class="shipping-progress-box">
            <p class="shipping-text">
              <template v-if="remainingForFreeShipping > 0">
                <strong>{{ formatPrice(remainingForFreeShipping) }}</strong> tutarında ürün ekleyenlere adrese gönderi ücretsiz
                (sadece yeni koleksiyondaki indirimsiz ürünlerde geçerlidir).
              </template>
              <template v-else>
                <strong>Tebrikler!</strong> Siparişiniz ücretsiz kargoya uygundur.
              </template>
            </p>
            <div
              class="progress-track"
              role="progressbar"
              :aria-valuenow="Math.round(shippingProgress)"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Ücretsiz kargo ilerleme durumu"
            >
              <div class="progress-fill" :style="{ width: `${shippingProgress}%` }" />
            </div>
          </div>

          <ul class="summary-notes">
            <li>ⓘ Ürünler rezerve edilmedi. Tükenme riskini alma!</li>
            <li class="note-arrow"><span>% Kampanya kodun var mı?</span><span>›</span></li>
            <li>🎁 Bir sonraki ekranda hediye seçeneklerini seç</li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-heading {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin-bottom: 24px;
}

/* Boş Sepet */
.login-promo-card {
  background: #f5f5f5;
  padding: 24px 28px;
  max-width: 340px;
  margin-bottom: 48px;
}

.promo-title {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 14px;
}

.promo-list {
  list-style: none;
  padding: 0;
  margin: 0 0 22px;
  font-size: 12px;
  color: #333333;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.promo-btn {
  display: block;
  width: 100%;
  text-align: center;
  background: #000000;
  color: #ffffff;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  padding: 13px 16px;
  border-radius: 999px;
}

.wishlist-heading {
  display: inline-block;
  font-size: 20px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  margin-bottom: 16px;
}

.wishlist-placeholder-card {
  width: 210px;
  height: 260px;
  background: #ececec;
}

/* Dolu Sepet */
.cart-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 56px;
  align-items: flex-start;
}

.cart-item {
  display: flex;
  gap: 24px;
  padding: 18px 0;
  border-bottom: 1px solid #f0f0f0;
}

.item-image {
  width: 120px;
  height: 160px;
  object-fit: cover;
  background: #f0f0f0;
  flex-shrink: 0;
}

.item-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.item-top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}

.item-title {
  font-size: 14px;
  font-weight: 500;
}

.item-actions {
  display: flex;
  gap: 10px;
}

.action-icon {
  border: none;
  background: transparent;
  color: #111111;
  cursor: pointer;
  padding: 2px;
}

.item-variant {
  font-size: 12px;
  color: #666666;
  margin-bottom: 14px;
}

.variant-size {
  text-decoration: underline;
  color: #111111;
}

.item-price {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 16px;
}

.qty-control {
  display: inline-flex;
  align-items: center;
  gap: 18px;
}

.qty-btn {
  border: none;
  background: transparent;
  font-size: 18px;
  color: #111111;
  cursor: pointer;
  padding: 2px 6px;
}

.qty-val {
  font-size: 14px;
  min-width: 14px;
  text-align: center;
}

/* Sağ Özet */
.summary-box {
  background: #f7f7f7;
  padding: 24px;
  margin-bottom: 16px;
}

.summary-title {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 18px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 16px;
}

.free-store-banner {
  background: #e6f9eb;
  color: #111111;
  font-size: 12px;
  padding: 10px 12px;
  margin-bottom: 20px;
}

.summary-total-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px solid #e5e5e5;
  padding-top: 16px;
  margin-bottom: 22px;
}

.total-label {
  font-size: 15px;
}

.tax-note {
  font-size: 12px;
  color: #666666;
}

.total-amount {
  font-size: 18px;
}

.checkout-btn {
  display: block;
  width: 100%;
  text-align: center;
  background: #a5d8ff;
  color: #111111;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 14px;
  border-radius: 999px;
}

.checkout-btn:hover {
  background: #91cefc;
}

.shipping-progress-box {
  padding: 12px 0 18px;
  border-bottom: 1px solid #ececec;
  margin-bottom: 12px;
}

.shipping-text {
  font-size: 12px;
  color: #333333;
  line-height: 1.45;
  margin-bottom: 10px;
}

.progress-track {
  width: 100%;
  height: 3px;
  background: #e5e5e5;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #2f80ed;
}

.summary-notes {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 12px;
  color: #555555;
}

.summary-notes li {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.note-arrow {
  display: flex;
  justify-content: space-between;
}

@media (max-width: 900px) {
  .cart-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>