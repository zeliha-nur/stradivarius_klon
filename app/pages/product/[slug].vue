<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import type { CatalogProduct } from '~/components/molecules/ProductCard.vue'

const route = useRoute()
const cartStore = useCartStore()

const slug = computed(() => String(route.params.slug || 'd92-straight-fit-genis-paca-jean'))

interface DetailProduct extends CatalogProduct {
  description: string
  code: string
  sizes: string[]
  gallery: string[]
  colorNames: string[]
}

const mockCatalog: DetailProduct[] = [
  {
    id: 1,
    slug: 'd92-straight-fit-genis-paca-jean',
    title: 'D92 Straight fit geniş paça jean',
    price: 1990,
    image: '/images/latest/latest-06.jpg',
    category: 'jean',
    badge: 'YENİ',
    code: '1492/320/712',
    description: 'Orta bel, beş cepli, düz kesim ve geniş paçalı jean. Önü fermuar ve metal düğme kapamalı.',
    sizes: ['32', '34', '36', '38', '40', '42'],
    gallery: ['/images/latest/latest-06.jpg', '/images/latest/latest-01.jpg', '/images/latest/latest-08.jpg'],
    colors: ['#1e3a5f', '#111111'],
    colorNames: ['Koyu Mavi', 'Siyah']
  },
  {
    id: 2,
    slug: 'd80-barrel-fit-jean',
    title: 'D80 barrel fit jean',
    price: 2190,
    image: '/images/latest/latest-01.jpg',
    category: 'jean',
    code: '1480/110/400',
    description: 'Yüksek bel, hafif yuvarlatılmış bacak kesimli barrel fit denim pantolon.',
    sizes: ['32', '34', '36', '38', '40'],
    gallery: ['/images/latest/latest-01.jpg', '/images/latest/latest-06.jpg'],
    colors: ['#5a7fa3'],
    colorNames: ['Orta Mavi']
  },
  {
    id: 3,
    slug: 'ayarlanabilir-dugmeli-kisa-paca-pantolon',
    title: 'Ayarlanabilir düğmeli klasik pantolon',
    price: 1890,
    image: '/images/latest/latest-10.jpg',
    category: 'pantolon',
    code: '4512/804/250',
    description: 'Yüksek bel, kemer köprülü ve ayarlanabilir düğme detaylı düz kesim pantolon.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    gallery: ['/images/latest/latest-10.jpg', '/images/latest/latest-09.jpg'],
    colors: ['#2b2b2b', '#8c7d6b'],
    colorNames: ['Antrasit', 'Taş']
  },
  {
    id: 4,
    slug: 'd91-dusuk-bel-genis-paca-jean',
    title: 'D91 düşük bel geniş paça jean',
    price: 1590,
    oldPrice: 1990,
    image: '/images/latest/latest-08.jpg',
    category: 'jean',
    badge: 'İNDİRİM',
    code: '1491/201/700',
    description: 'Düşük bel, rahat kalıp, geniş paça tasarım.',
    sizes: ['32', '34', '36', '38', '40'],
    gallery: ['/images/latest/latest-08.jpg', '/images/latest/latest-06.jpg'],
    colors: ['#7c9bb5'],
    colorNames: ['Açık Mavi']
  }
]

const product = computed<DetailProduct>(() => {
  return mockCatalog.find((item) => item.slug === slug.value) ?? mockCatalog[0]!
})

const selectedImage = ref(0)
const selectedSize = ref<string | null>(null)
const selectedColorIndex = ref(0)
const isFavorite = ref(false)
const sizeError = ref(false)
const addedFeedback = ref(false)
const openAccordion = ref<'desc' | 'shipping' | null>('desc')
const isMiniCartOpen = ref(false)

watch(slug, () => {
  selectedImage.value = 0
  selectedSize.value = null
  selectedColorIndex.value = 0
  sizeError.value = false
  addedFeedback.value = false
})

const similarProducts = computed(() =>
  mockCatalog.filter((p) => p.id !== product.value.id).slice(0, 4)
)

function handleAddToCart() {
  if (!selectedSize.value) {
    sizeError.value = true
    return
  }
  sizeError.value = false

  cartStore.addItem?.({
    productId: String(product.value.id),
    title: product.value.title,
    price: product.value.price,
    image: product.value.image,
    color: product.value.colorNames[selectedColorIndex.value] ?? 'Standart',
    size: selectedSize.value,
    quantity: 1
  })

  addedFeedback.value = true
  isMiniCartOpen.value = true
  setTimeout(() => {
    addedFeedback.value = false
  }, 2000)
}

function selectSizeAndAdd(size: string) {
  selectedSize.value = size
  sizeError.value = false
  handleAddToCart()
}

useSeoMeta({
  title: () => `${product.value.title} | Stradivarius`,
  description: () => product.value.description
})
</script>

<template>
  <section class="product-detail-page">
    <p class="breadcrumb">
      <NuxtLink to="/">ANASAYFA</NuxtLink>
      <span> / </span>
      <NuxtLink :to="`/category/${product.category}`">{{ product.category.toUpperCase() }}</NuxtLink>
      <span> / </span>
      <span>{{ product.title.toUpperCase() }}</span>
    </p>

    <div class="detail-grid">
      <!-- Sol: Galeri -->
      <div class="gallery-col">
        <div class="thumbs-list">
          <button
            v-for="(img, idx) in product.gallery"
            :key="img + idx"
            type="button"
            class="thumb-btn"
            :class="{ active: selectedImage === idx }"
            @click="selectedImage = idx"
          >
            <img :src="img" :alt="`${product.title} görsel ${idx + 1}`" />
          </button>
        </div>

        <div class="main-image-wrap">
          <img
            :src="product.gallery[selectedImage] || product.image"
            :alt="product.title"
            class="main-image"
          />
          <div v-if="product.badge" class="badge-pos">
            <AtomsBaseBadge :label="product.badge" :variant="product.oldPrice ? 'red' : 'dark'" />
          </div>
        </div>
      </div>

      <!-- Sağ: Ürün Bilgisi ve Satın Alma -->
      <div class="info-col">
        <div class="title-row">
          <h1 class="product-title">{{ product.title }}</h1>
          <button
            type="button"
            class="fav-icon-btn"
            aria-label="Favorilere ekle"
            @click="isFavorite = !isFavorite"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" :fill="isFavorite ? '#111111' : 'none'" stroke="currentColor" stroke-width="1.5">
              <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
            </svg>
          </button>
        </div>

        <AtomsBasePrice :price="product.price" :old-price="product.oldPrice" />
        <p class="product-code">Ref. {{ product.code }}</p>

        <!-- Renk Seçimi -->
        <div v-if="product.colors?.length" class="selector-block">
          <p class="selector-label">
            RENK: <span>{{ product.colorNames[selectedColorIndex] || 'Standart' }}</span>
          </p>
          <div class="colors-row">
            <button
              v-for="(color, idx) in product.colors"
              :key="color"
              type="button"
              class="color-dot"
              :class="{ active: selectedColorIndex === idx }"
              :style="{ backgroundColor: color }"
              :aria-label="product.colorNames[idx]"
              @click="selectedColorIndex = idx"
            />
          </div>
        </div>

        <!-- Beden Seçimi -->
        <div class="selector-block">
          <p class="selector-label">BEDEN SEÇ</p>
          <div class="sizes-grid">
            <button
              v-for="size in product.sizes"
              :key="size"
              type="button"
              class="size-btn"
              :class="{ active: selectedSize === size }"
              @click="selectSizeAndAdd(size)"
            >
              {{ size }}
            </button>
          </div>
          <p v-if="sizeError" class="size-error">Lütfen sepete eklemeden önce bir beden seçin.</p>
        </div>

        <button type="button" class="add-cart-btn" @click="handleAddToCart">
          {{ addedFeedback ? 'SEPETE EKLENDİ ✓' : 'SEPETE EKLE' }}
        </button>

        <!-- Akordeonlar -->
        <div class="accordions">
          <div class="accordion-item">
            <button
              type="button"
              class="accordion-trigger"
              @click="openAccordion = openAccordion === 'desc' ? null : 'desc'"
            >
              <span>ÜRÜN DETAYI</span>
              <span>{{ openAccordion === 'desc' ? '−' : '+' }}</span>
            </button>
            <p v-if="openAccordion === 'desc'" class="accordion-body">
              {{ product.description }}
            </p>
          </div>

          <div class="accordion-item">
            <button
              type="button"
              class="accordion-trigger"
              @click="openAccordion = openAccordion === 'shipping' ? null : 'shipping'"
            >
              <span>KARGO VE İADE</span>
              <span>{{ openAccordion === 'shipping' ? '−' : '+' }}</span>
            </button>
            <p v-if="openAccordion === 'shipping'" class="accordion-body">
              2599 TL ve üzeri siparişlerde ücretsiz kargo. Mağazaya teslimat ücretsizdir. 30 gün içinde ücretsiz iade.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Benzer Ürünler -->
    <div v-if="similarProducts.length" class="similar-section">
      <h2 class="similar-title">BENZER ÜRÜNLER</h2>
      <div class="similar-grid">
        <MoleculesProductCard
          v-for="item in similarProducts"
          :key="item.id"
          :product="item"
        />
      </div>
    </div>

    <!-- Sağdan Açılan Mini Sepet -->
    <OrganismsMiniCartDrawer
      :is-open="isMiniCartOpen"
      :added-image="product.image"
      :added-title="product.title"
      @close="isMiniCartOpen = false"
    />
  </section>
</template>

<style scoped>
.product-detail-page {
  min-height: 85vh;
  background: #ffffff;
  color: #111111;
  padding: 100px 32px 72px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.breadcrumb {
  font-size: 11px;
  color: #767676;
  letter-spacing: 0.04em;
  margin-bottom: 24px;
}

.breadcrumb a {
  color: #767676;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 48px;
  align-items: flex-start;
  margin-bottom: 72px;
}

.gallery-col {
  display: grid;
  grid-template-columns: 82px 1fr;
  gap: 14px;
}

.thumbs-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.thumb-btn {
  border: 1px solid transparent;
  padding: 0;
  background: #f4f4f4;
  cursor: pointer;
  overflow: hidden;
  aspect-ratio: 3 / 4;
}

.thumb-btn.active {
  border-color: #111111;
}

.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.main-image-wrap {
  position: relative;
  background: #f4f4f4;
  aspect-ratio: 3 / 4;
  overflow: hidden;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.badge-pos {
  position: absolute;
  top: 14px;
  left: 14px;
}

.info-col {
  position: sticky;
  top: 100px;
}

.title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.product-title {
  font-size: 22px;
  font-weight: 600;
  line-height: 1.25;
}

.fav-icon-btn {
  border: none;
  background: transparent;
  color: #111111;
  cursor: pointer;
  padding: 4px;
}

.product-code {
  font-size: 11px;
  color: #888888;
  margin-top: 6px;
  margin-bottom: 24px;
}

.selector-block {
  margin-bottom: 24px;
}

.selector-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 10px;
}

.selector-label span {
  font-weight: 400;
  color: #555555;
}

.colors-row {
  display: flex;
  gap: 10px;
}

.color-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  outline: 1px solid #d4d4d4;
  outline-offset: 2px;
}

.color-dot.active {
  outline-color: #111111;
  outline-width: 1.5px;
}

.sizes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.size-btn {
  border: 1px solid #d4d4d4;
  background: #ffffff;
  color: #111111;
  padding: 11px 0;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.size-btn:hover {
  border-color: #111111;
}

.size-btn.active {
  background: #111111;
  color: #ffffff;
  border-color: #111111;
}

.size-error {
  font-size: 12px;
  color: #e60023;
  margin-top: 8px;
}

.add-cart-btn {
  width: 100%;
  background: #111111;
  color: #ffffff;
  border: none;
  padding: 15px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  cursor: pointer;
  margin-bottom: 28px;
}

.add-cart-btn:hover {
  background: #2b2b2b;
}

.accordions {
  border-top: 1px solid #ececec;
}

.accordion-item {
  border-bottom: 1px solid #ececec;
}

.accordion-trigger {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border: none;
  background: transparent;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  color: #111111;
}

.accordion-body {
  font-size: 13px;
  color: #555555;
  line-height: 1.55;
  padding-bottom: 16px;
}

.similar-section {
  border-top: 1px solid #ececec;
  padding-top: 40px;
}

.similar-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 24px;
}

.similar-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px 14px;
}

@media (max-width: 960px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .info-col {
    position: static;
  }
  .similar-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .product-detail-page {
    padding: 88px 16px 56px;
  }
  .gallery-col {
    grid-template-columns: 1fr;
  }
  .thumbs-list {
    flex-direction: row;
    order: 2;
  }
  .thumb-btn {
    width: 64px;
  }
}
</style>