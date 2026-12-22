<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import type { CatalogProduct } from '~/components/molecules/ProductCard.vue'

const route = useRoute()
const cartStore = useCartStore()

const slug = computed(() => String(route.params.slug || 'd92-straight-fit-genis-paca-jean'))

interface ColorVariant {
  name: string
  hex: string
  image: string
}

interface DetailProduct extends CatalogProduct {
  description: string
  code: string
  tag?: string
  sizes: string[]
  gallery: string[]
  colorVariants: ColorVariant[]
  modelInfo: string
  materialOuter: string
  materialLining: string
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
    tag: 'NIGHT OUT',
    code: '1492/320/712',
    modelInfo: 'MODELİN BOYU: 175 CM - MODELİN GİYDİĞİ BEDEN: 36',
    description: 'Orta bel, beş cepli, düz kesim ve geniş paçalı jean. Önü fermuar ve metal düğme kapamalı. Çeşitli renk seçenekleri mevcuttur.',
    materialOuter: '%65 polyester, %30 poliamit, %5 elastan',
    materialLining: '%95 polyester, %5 elastan',
    sizes: ['32', '34', '36', '38', '40', '42'],
    gallery: [
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-09.jpg',
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-09.jpg'
    ],
    colors: ['#9ab4c9', '#3b2b23', '#5a7fa3', '#162238', '#222222'],
    colorVariants: [
      { name: 'Açık Mavi', hex: '#9ab4c9', image: '/images/latest/latest-06.jpg' },
      { name: 'Kahverengi', hex: '#3b2b23', image: '/images/latest/latest-01.jpg' },
      { name: 'Orta Mavi', hex: '#5a7fa3', image: '/images/latest/latest-08.jpg' },
      { name: 'Koyu Mavi', hex: '#162238', image: '/images/latest/latest-09.jpg' },
      { name: 'Koyu Gri', hex: '#222222', image: '/images/latest/latest-10.jpg' }
    ]
  },
  {
    id: 2,
    slug: 'd80-barrel-fit-jean',
    title: 'D80 barrel fit jean',
    price: 2190,
    image: '/images/latest/latest-01.jpg',
    category: 'jean',
    tag: 'NEW COLLECTION',
    code: '1480/110/400',
    modelInfo: 'MODELİN BOYU: 173 CM - MODELİN GİYDİĞİ BEDEN: 36',
    description: 'Yüksek bel, hafif yuvarlatılmış bacak kesimli barrel fit denim pantolon. Çeşitli renk seçenekleri mevcuttur.',
    materialOuter: '%99 pamuk, %1 elastan',
    materialLining: '%100 pamuk',
    sizes: ['32', '34', '36', '38', '40'],
    gallery: [
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-09.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-08.jpg'
    ],
    colors: ['#9ab4c9', '#3b2b23', '#5a7fa3', '#162238', '#222222'],
    colorVariants: [
      { name: 'Açık Mavi', hex: '#9ab4c9', image: '/images/latest/latest-01.jpg' },
      { name: 'Kahverengi', hex: '#3b2b23', image: '/images/latest/latest-06.jpg' },
      { name: 'Orta Mavi', hex: '#5a7fa3', image: '/images/latest/latest-08.jpg' },
      { name: 'Koyu Mavi', hex: '#162238', image: '/images/latest/latest-09.jpg' },
      { name: 'Koyu Gri', hex: '#222222', image: '/images/latest/latest-10.jpg' }
    ]
  },
  {
    id: 3,
    slug: 'capraz-belli-baggy-jean',
    title: 'Çapraz belli baggy jean',
    price: 2590,
    image: '/images/latest/latest-10.jpg',
    category: 'jean',
    code: '4512/804/250',
    modelInfo: 'MODELİN BOYU: 174 CM - MODELİN GİYDİĞİ BEDEN: S',
    description: 'Çapraz bel detaylı, rahat kesim baggy denim pantolon.',
    materialOuter: '%100 pamuk',
    materialLining: '%100 pamuk',
    sizes: ['32', '34', '36', '38', '40'],
    gallery: [
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-09.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-09.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg'
    ],
    colors: ['#2b2b2b', '#8c7d6b'],
    colorVariants: [
      { name: 'Koyu Gri', hex: '#2b2b2b', image: '/images/latest/latest-10.jpg' },
      { name: 'Taş', hex: '#8c7d6b', image: '/images/latest/latest-09.jpg' }
    ]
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
    modelInfo: 'MODELİN BOYU: 173 CM - MODELİN GİYDİĞİ BEDEN: 34',
    description: 'Düşük bel, rahat kalıp, geniş paça tasarım.',
    materialOuter: '%100 pamuk',
    materialLining: '%100 pamuk',
    sizes: ['32', '34', '36', '38', '40'],
    gallery: [
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-10.jpg',
      '/images/latest/latest-09.jpg',
      '/images/latest/latest-08.jpg',
      '/images/latest/latest-06.jpg',
      '/images/latest/latest-01.jpg',
      '/images/latest/latest-10.jpg'
    ],
    colors: ['#7c9bb5', '#111111'],
    colorVariants: [
      { name: 'Açık Mavi', hex: '#7c9bb5', image: '/images/latest/latest-08.jpg' },
      { name: 'Siyah', hex: '#111111', image: '/images/latest/latest-06.jpg' }
    ]
  }
]

const stradilooksPhotos = [
  '/images/latest/latest-06.jpg',
  '/images/latest/latest-01.jpg',
  '/images/latest/latest-08.jpg',
  '/images/latest/latest-09.jpg',
  '/images/latest/latest-10.jpg'
]

const product = computed<DetailProduct>(() => {
  return mockCatalog.find((item) => item.slug === slug.value) ?? mockCatalog[0]!
})

const selectedSize = ref<string | null>(null)
const selectedColorIndex = ref(0)
const isFavorite = ref(false)
const isMiniCartOpen = ref(false)
const lightboxIndex = ref<number | null>(null)
const lightboxZoom = ref(1)
const isLbSizeOpen = ref(false)
const galleryRef = ref<HTMLElement | null>(null)

const activeLightboxImage = computed(() => {
  if (lightboxIndex.value === null) return null
  return product.value.gallery[lightboxIndex.value] ?? null
})

function openLightbox(idx: number) {
  lightboxIndex.value = idx
  lightboxZoom.value = 1
  isLbSizeOpen.value = false
}

function closeLightbox() {
  lightboxIndex.value = null
  lightboxZoom.value = 1
  isLbSizeOpen.value = false
}

function zoomInLightbox() {
  lightboxZoom.value = Math.min(2, Number((lightboxZoom.value + 0.25).toFixed(2)))
}

function zoomOutLightbox() {
  lightboxZoom.value = Math.max(1, Number((lightboxZoom.value - 0.25).toFixed(2)))
}

watch(slug, () => {
  selectedSize.value = null
  selectedColorIndex.value = 0
  closeLightbox()
  if (galleryRef.value) galleryRef.value.scrollLeft = 0
})

function handleGalleryWheel(e: WheelEvent) {
  const el = galleryRef.value
  if (!el) return
  const atStart = el.scrollLeft <= 0 && e.deltaY < 0
  const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 && e.deltaY > 0
  if (atStart || atEnd) return
  e.preventDefault()
  el.scrollLeft += e.deltaY
}

const completeLookProducts = computed(() =>
  mockCatalog.filter((p) => p.id !== product.value.id).slice(0, 4)
)

const mayLikeProducts = computed(() => [
  ...mockCatalog,
  ...mockCatalog.map((item) => ({ ...item, id: item.id + 100 }))
])

function selectSizeAndAdd(size: string) {
  selectedSize.value = size

  cartStore.addItem?.({
    productId: String(product.value.id),
    title: product.value.title,
    price: product.value.price,
    image: product.value.colorVariants[selectedColorIndex.value]?.image ?? product.value.image,
    color: product.value.colorVariants[selectedColorIndex.value]?.name ?? 'Standart',
    size,
    quantity: 1
  })

  isMiniCartOpen.value = true
}

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}

function scrollToInfo() {
  document.getElementById('details-section')?.scrollIntoView({ behavior: 'smooth' })
}

const activeCareIndex = ref(0)
const activeInfoPanel = ref<'store' | 'eco' | 'shipping' | null>(null)
const ecoTab = ref<'composition' | 'certified'>('composition')
const shippingTab = ref<'delivery' | 'returns'>('delivery')
const selectedStoreSizes = ref<string[]>([])

function toggleStoreSize(size: string) {
  if (selectedStoreSizes.value.includes(size)) {
    selectedStoreSizes.value = selectedStoreSizes.value.filter((s) => s !== size)
  } else {
    selectedStoreSizes.value.push(size)
  }
}

const careItems = [
  { key: 'wash', label: '30°c de elde yikama' },
  { key: 'bleach', label: 'Beyazlatici kullanilmaz' },
  { key: 'iron', label: '110°c derecede ütüleme' },
  { key: 'dry', label: 'Kuru temizleme yapilamaz' },
  { key: 'tumble', label: 'Merdaneli temizleme yapilamaz' },
  { key: 'tag', label: 'Tersinden ütüleyin' }
]

useSeoMeta({
  title: () => `${product.value.title} | Stradivarius`,
  description: () => product.value.description
})
</script>

<template>
  <section class="product-detail-page">
    <!-- 1. ÜST 9 GÖRSELLİ YATAY KAYDIRMALI GALERİ (Ekranda 4 görünür) -->
    <div class="gallery-outer">
      <button type="button" class="gallery-back-btn" aria-label="Geri" @click="$router.back()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      <!-- Görseller kaysa da sağ üstte SABİT duran model boy/beden bilgisi -->
      <span class="model-info-fixed">{{ product.modelInfo }}</span>

      <div ref="galleryRef" class="strip-gallery" @wheel="handleGalleryWheel">
        <div
          v-for="(img, idx) in product.gallery"
          :key="img + idx"
          class="gallery-tile"
          @click="openLightbox(idx)"
        >
          <img :src="img" :alt="`${product.title} görsel ${idx + 1}`" class="tile-img" />
        </div>
      </div>

      <!-- Sağ alt sabit "STİLİ GÖRÜNTÜLE" + içi boş kalp -->
      <div class="tile-actions">
        <a href="#complete-look" class="view-style-btn">STİLİ GÖRÜNTÜLE</a>
        <button
          type="button"
          class="tile-fav-btn"
          aria-label="Favorilere ekle"
          @click="isFavorite = !isFavorite"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            :fill="isFavorite ? '#111111' : 'none'"
            stroke="#111111"
            stroke-width="1.5"
          >
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 2. ÜRÜN DETAYI & MALZEME BİLEŞİMİ -->
    <div id="details-section" class="details-grid">
      <div class="details-left">
        <h2 class="details-title">{{ product.title.toUpperCase() }}</h2>
        <p class="details-ref">AÇIK MAVİ | REF. {{ product.code }}</p>
        <p class="details-desc">{{ product.description }}</p>
        <p v-if="product.tag" class="details-tag">{{ product.tag }}</p>
        <button type="button" class="details-link" @click="activeInfoPanel = 'store'">
          MAĞAZA STOK DURUMU →
        </button>
      </div>

      <div class="details-center">
        <img :src="product.image" :alt="product.title" class="cutout-img" />
      </div>

      <div class="details-right">
        <h3 class="care-heading">MALZEME BİLEŞİMİ VE BAKIM</h3>
        <div class="care-block">
          <p class="care-sub">Dış</p>
          <p>{{ product.materialOuter }}</p>
          <p class="care-sub">Astar</p>
          <p>{{ product.materialLining }}</p>
        </div>

        <!-- Etkileşimli Yıkama İkonları -->
        <div class="care-icons">
          <button
            v-for="(item, idx) in careItems"
            :key="item.key"
            type="button"
            class="care-ico-btn"
            :class="{ active: activeCareIndex === idx }"
            :aria-label="item.label"
            @mouseenter="activeCareIndex = idx"
            @click="activeCareIndex = idx"
          >
            <svg v-if="item.key === 'wash'" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M3 5l3 13h16l3-13" />
              <path d="M4.5 9c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0" />
              <line x1="6" y1="21" x2="22" y2="21" />
              <text x="14" y="16" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">30</text>
            </svg>
            <svg v-else-if="item.key === 'bleach'" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <polygon points="14,3 25,20 3,20" />
              <line x1="4" y1="4" x2="24" y2="21" />
              <line x1="24" y1="4" x2="4" y2="21" />
            </svg>
            <svg v-else-if="item.key === 'iron'" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M6 6h14l4 13H4c0-5 4-8 10-8h7" />
              <circle cx="13" cy="15" r="1.3" fill="currentColor" stroke="none" />
            </svg>
            <svg v-else-if="item.key === 'dry'" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="14" cy="12" r="8.5" />
              <line x1="4" y1="3" x2="24" y2="21" />
              <line x1="24" y1="3" x2="4" y2="21" />
            </svg>
            <svg v-else-if="item.key === 'tumble'" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="5" y="3" width="18" height="18" />
              <circle cx="14" cy="12" r="7.5" />
              <line x1="4" y1="3" x2="24" y2="21" />
              <line x1="24" y1="3" x2="4" y2="21" />
            </svg>
            <svg v-else width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M16 4l6 4-8 12-7-4L15 4z" />
              <circle cx="17.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
              <line x1="11" y1="12" x2="15.5" y2="14.5" />
              <line x1="9.5" y1="14.5" x2="14" y2="17" />
            </svg>
          </button>
        </div>
        <p class="care-note">{{ careItems[activeCareIndex]?.label }}</p>

        <button type="button" class="care-text-link" @click="activeInfoPanel = 'eco'">
          ÇEVRESEL ÖZELLİKLER
        </button>

        <button type="button" class="care-heading mt-block clickable-heading" @click="activeInfoPanel = 'shipping'">
          GÖNDERİLER VE İADELER →
        </button>
        <p class="free-ship-note">Mağazaya ücretsiz gönderi!</p>
      </div>
    </div>

    <!-- ORTADA AÇILAN MODALLAR (Stok / Çevresel / Gönderi ve İade) -->
    <div v-if="activeInfoPanel" class="center-modal-backdrop" @click="activeInfoPanel = null">
      <!-- 1. MAĞAZA STOK DURUMU MODALI -->
      <div v-if="activeInfoPanel === 'store'" class="center-modal store-modal" @click.stop>
        <button type="button" class="center-modal-close" aria-label="Kapat" @click="activeInfoPanel = null">×</button>
        <div class="store-modal-grid">
          <div class="store-modal-left">
            <div class="store-img-box">
              <img :src="product.image" :alt="product.title" />
            </div>
            <p class="store-prod-title">{{ product.title }}</p>
            <p class="store-prod-ref">AÇIK MAVİ | REF. {{ product.code }}</p>
          </div>
          <div class="store-modal-right">
            <h3 class="modal-big-title">MAĞAZA STOK DURUMU</h3>
            <p class="modal-sub-heading">BİR VEYA DAHA FAZLA BEDEN SEÇİN</p>
            <div class="store-size-row">
              <button
                v-for="size in product.sizes"
                :key="size"
                type="button"
                class="store-size-btn"
                :class="{ active: selectedStoreSizes.includes(size) }"
                @click="toggleStoreSize(size)"
              >
                {{ size }}
              </button>
            </div>
            <p class="modal-sub-heading mt-store">EN YAKIN MAĞAZAYI ARA</p>
            <div class="store-search-line">
              <input type="text" placeholder="Adres veya posta kodu gir" />
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="1.6">
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. COMPOSITION, CARE AND ENVIRONMENTAL CHARACTERISTIC MODALI -->
      <div v-else-if="activeInfoPanel === 'eco'" class="center-modal eco-modal" @click.stop>
        <button type="button" class="center-modal-close" aria-label="Kapat" @click="activeInfoPanel = null">×</button>
        <h3 class="modal-big-title eco-title">COMPOSİTİON, CARE AND ENVİRONMENTAL CHARACTERİSTİC</h3>
        <div class="eco-modal-grid">
          <div class="eco-tabs">
            <button
              type="button"
              class="eco-tab-btn"
              :class="{ active: ecoTab === 'composition' }"
              @click="ecoTab = 'composition'"
            >
              MALZEME BİLEŞİMİ VE BAKIM
            </button>
            <button
              type="button"
              class="eco-tab-btn"
              :class="{ active: ecoTab === 'certified' }"
              @click="ecoTab = 'certified'"
            >
              CERTİFİED MATERİALS
            </button>
          </div>

          <div class="eco-content">
            <template v-if="ecoTab === 'composition'">
              <h4 class="eco-sec-title">BİLEŞİM</h4>
              <div class="eco-comp-text">
                <p><strong>Dış</strong></p>
                <p>{{ product.materialOuter }}</p>
                <p class="mt-sm"><strong>Astar</strong></p>
                <p>{{ product.materialLining }}</p>
              </div>

              <h4 class="eco-sec-title mt-lg">BAKIM</h4>
              <ul class="eco-care-list">
                <li v-for="item in careItems" :key="item.key" class="eco-care-row">
                  <svg v-if="item.key === 'wash'" width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3 5l3 13h16l3-13" />
                    <path d="M4.5 9c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0" />
                    <line x1="6" y1="21" x2="22" y2="21" />
                    <text x="14" y="16" text-anchor="middle" font-size="8" font-weight="600" fill="currentColor" stroke="none">30</text>
                  </svg>
                  <svg v-else-if="item.key === 'bleach'" width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polygon points="14,3 25,20 3,20" />
                    <line x1="4" y1="4" x2="24" y2="21" />
                    <line x1="24" y1="4" x2="4" y2="21" />
                  </svg>
                  <svg v-else-if="item.key === 'iron'" width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 6h14l4 13H4c0-5 4-8 10-8h7" />
                    <circle cx="13" cy="15" r="1.3" fill="currentColor" stroke="none" />
                  </svg>
                  <svg v-else-if="item.key === 'dry'" width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="14" cy="12" r="8.5" />
                    <line x1="4" y1="3" x2="24" y2="21" />
                    <line x1="24" y1="3" x2="4" y2="21" />
                  </svg>
                  <svg v-else-if="item.key === 'tumble'" width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="5" y="3" width="18" height="18" />
                    <circle cx="14" cy="12" r="7.5" />
                    <line x1="4" y1="3" x2="24" y2="21" />
                    <line x1="24" y1="3" x2="4" y2="21" />
                  </svg>
                  <svg v-else width="22" height="20" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M16 4l6 4-8 12-7-4L15 4z" />
                    <circle cx="17.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
                    <line x1="11" y1="12" x2="15.5" y2="14.5" />
                    <line x1="9.5" y1="14.5" x2="14" y2="17" />
                  </svg>
                  <span>{{ item.label }}</span>
                </li>
              </ul>
            </template>

            <template v-else>
              <h4 class="eco-sec-title">CERTİFİED MATERİALS</h4>
              <p class="eco-comp-text">
                Bu üründe kullanılan malzemeler, çevresel ve sosyal standartlara uygun sertifikalı tedarikçilerden temin edilmiştir.
              </p>
            </template>
          </div>
        </div>
      </div>

      <!-- 3. GÖNDERİ & İADE MODALI -->
      <div v-else class="center-modal ship-modal" @click.stop>
        <button type="button" class="center-modal-close" aria-label="Kapat" @click="activeInfoPanel = null">×</button>
        <div class="ship-modal-grid">
          <div class="ship-modal-left">
            <img :src="product.image" alt="Stradivarius Gönderi" />
          </div>
          <div class="ship-modal-right">
            <div class="ship-tabs">
              <button
                type="button"
                class="ship-tab-btn"
                :class="{ active: shippingTab === 'delivery' }"
                @click="shippingTab = 'delivery'"
              >
                GÖNDERİ
              </button>
              <button
                type="button"
                class="ship-tab-btn"
                :class="{ active: shippingTab === 'returns' }"
                @click="shippingTab = 'returns'"
              >
                İADE
              </button>
            </div>

            <div class="ship-scroll-body">
              <template v-if="shippingTab === 'delivery'">
                <p class="ship-lead">Siparişlerini sana en uygun gönderi yöntemiyle teslim al.</p>
                <div class="ship-row">
                  <div><strong>Teslimat Noktası</strong><span>2 - 4 iş günü</span></div>
                  <strong>80,00 TL</strong>
                </div>
                <div class="ship-row">
                  <div><strong>YARIN</strong><span>16:00'a kadar verilen siparişleriniz ertesi gün teslim edilir.</span></div>
                  <strong>129,00 TL</strong>
                </div>
                <div class="ship-row">
                  <div><strong>Aynı gün teslimat (Sadece İstanbul)</strong><span>1 iş günü</span></div>
                  <strong>169,00 TL</strong>
                </div>
                <div class="ship-row">
                  <div><strong>Standart ev teslimat</strong><span>2-4 iş günü</span></div>
                  <strong>89,00 TL</strong>
                </div>
                <div class="ship-row">
                  <div><strong>Mağazadan teslimat</strong><span>2-4 iş günü</span></div>
                  <strong>ÜCRETSİZ</strong>
                </div>
                <p class="ship-help">Daha fazla bilgiye <u>Yardım</u> bölümümüzden erişebilirsin.</p>
              </template>

              <template v-else>
                <p class="ship-lead">Satın alma tarihinden itibaren 30 gün içinde ücretsiz iade hakkınız vardır.</p>
                <div class="ship-row">
                  <div><strong>Mağazaya iade</strong><span>Tüm Stradivarius mağazalarına ücretsiz teslim edebilirsiniz.</span></div>
                  <strong>ÜCRETSİZ</strong>
                </div>
                <div class="ship-row">
                  <div><strong>Teslimat noktasından iade</strong><span>Size en yakın teslimat noktasından ücretsiz iade.</span></div>
                  <strong>ÜCRETSİZ</strong>
                </div>
                <p class="ship-help">Daha fazla bilgiye <u>Yardım</u> bölümümüzden erişebilirsin.</p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. DİĞER RENKLER (Tam ekran 5'li grid) -->
    <div class="section-block other-colors-section">
      <h2 class="section-heading">DİĞER RENKLER</h2>
      <div class="other-colors-grid">
        <button
          v-for="(variant, idx) in product.colorVariants"
          :key="variant.name"
          type="button"
          class="other-color-card"
          :class="{ active: selectedColorIndex === idx }"
          @click="selectedColorIndex = idx"
        >
          <img :src="variant.image" :alt="variant.name" />
          <span>{{ variant.name.toUpperCase() }}</span>
        </button>
      </div>
    </div>

    <!-- 4. #STRADILOOKS (FOTOĞRAF KOLAJI) -->
    <div class="stradilooks-section">
      <div class="stradilooks-header">
        <h2 class="stradilooks-title">#STRADILOOKS</h2>
        <p class="stradilooks-desc">
          En sevdiğiniz Stradivarius giysilerini nasıl kombinleyeceğinizi öğrenmek ister misiniz?
          Stilini @stradivarius olarak bizden bahsederek ya da <strong>#stradilooks</strong> etiketiyle paylaş.
        </p>
      </div>

      <div class="stradilooks-grid">
        <div class="looks-left">
          <div class="looks-top-row">
            <img :src="stradilooksPhotos[0]" alt="Stradilook 1" />
            <img :src="stradilooksPhotos[1]" alt="Stradilook 2" />
          </div>
          <div class="looks-bottom-row">
            <img :src="stradilooksPhotos[2]" alt="Stradilook 3" />
            <img :src="stradilooksPhotos[3]" alt="Stradilook 4" />
            <img :src="stradilooksPhotos[4]" alt="Stradilook 5" />
          </div>
        </div>
        <div class="looks-right">
          <img :src="product.gallery[1] || product.image" alt="Stradilook Büyük" />
        </div>
      </div>
    </div>

    <!-- 5. GÖRÜNÜMÜNÜZÜ TAMAMLAYIN -->
    <div id="complete-look" class="section-block">
      <h2 class="section-heading">GÖRÜNÜMÜNÜZÜ TAMAMLAYIN</h2>
      <div class="complete-grid">
        <MoleculesProductCard
          v-for="item in completeLookProducts"
          :key="item.id"
          :product="item"
        />
      </div>
    </div>

    <!-- 6. İLGİNİ ÇEKEBİLİR -->
    <div class="section-block last-section">
      <h2 class="section-heading">İLGİNİ ÇEKEBİLİR</h2>
      <div class="may-like-grid">
        <MoleculesProductCard
          v-for="item in mayLikeProducts"
          :key="item.id"
          :product="item"
        />
      </div>
    </div>

    <!-- SABİT ALT ÜRÜN BİLGİ & BEDEN BARI -->
    <div class="sticky-product-bar">
      <div class="info-left">
        <h1 class="bar-product-title">{{ product.title.toUpperCase() }}</h1>
        <button type="button" class="more-info-btn" @click="scrollToInfo">
          Daha fazla bilgi ⌄
        </button>
      </div>

      <div class="info-price">
        <span v-if="product.oldPrice" class="old-price">{{ formatPrice(product.oldPrice) }}</span>
        <span class="current-price">{{ formatPrice(product.price) }}</span>
      </div>

      <div class="info-color">
        <p class="bar-label">RENK</p>
        <div class="color-swatches">
          <button
            v-for="(variant, idx) in product.colorVariants"
            :key="variant.name"
            type="button"
            class="swatch-btn"
            :class="{ active: selectedColorIndex === idx }"
            :style="{ backgroundColor: variant.hex }"
            :aria-label="variant.name"
            @click="selectedColorIndex = idx"
          />
        </div>
      </div>

      <div class="info-sizes">
        <div class="sizes-header">
          <p class="bar-label">BEDEN SEÇ</p>
          <button type="button" class="measures-link" @click="scrollToInfo">ÖLÇÜLER</button>
        </div>
        <div class="sizes-row">
          <button
            v-for="size in product.sizes"
            :key="size"
            type="button"
            class="size-chip"
            :class="{ active: selectedSize === size }"
            @click="selectSizeAndAdd(size)"
          >
            {{ size }}
          </button>
        </div>
      </div>
    </div>

    <!-- LIGHTBOX (Solda küçük görseller + ortada büyük görsel + sağ altta zoom + alt bar) -->
    <div v-if="activeLightboxImage" class="lightbox-backdrop" @click="closeLightbox">
      <button type="button" class="lightbox-close" aria-label="Kapat" @click.stop="closeLightbox">×</button>

      <!-- Sol dikey küçük görseller -->
      <div class="lightbox-thumbs" @click.stop>
        <button
          v-for="(img, idx) in product.gallery"
          :key="img + idx"
          type="button"
          class="lb-thumb"
          :class="{ active: lightboxIndex === idx }"
          @click="lightboxIndex = idx; lightboxZoom = 1"
        >
          <img :src="img" :alt="`Önizleme ${idx + 1}`" />
        </button>
      </div>

      <!-- Ortadaki büyük görsel -->
      <div class="lightbox-stage" @click.stop>
        <img
          :src="activeLightboxImage"
          :alt="product.title"
          class="lightbox-main-img"
          :style="{ transform: `scale(${lightboxZoom})` }"
        />
      </div>

      <!-- Sağ alt - / + zoom kontrolleri -->
      <div class="lightbox-zoom-controls" @click.stop>
        <button type="button" class="zoom-btn" aria-label="Uzaklaştır" @click="zoomOutLightbox">−</button>
        <span class="zoom-divider" />
        <button type="button" class="zoom-btn" aria-label="Yakınlaştır" @click="zoomInLightbox">+</button>
      </div>

      <!-- Alt sabit bar (Ürün adı + fiyat + BEDEN SEÇ) -->
      <div class="lightbox-bottom-bar" @click.stop>
        <div class="lb-bottom-left">
          <span class="lb-title">{{ product.title.toUpperCase() }}</span>
          <span class="lb-price">{{ formatPrice(product.price) }}</span>
        </div>

        <div class="lb-size-wrap">
          <button type="button" class="lb-size-trigger" @click="isLbSizeOpen = !isLbSizeOpen">
            BEDEN SEÇ <span>⌄</span>
          </button>
          <div v-if="isLbSizeOpen" class="lb-size-menu">
            <button
              v-for="size in product.sizes"
              :key="size"
              type="button"
              class="lb-size-option"
              @click="selectSizeAndAdd(size); closeLightbox()"
            >
              {{ size }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- SAĞDAN AÇILAN MİNİ SEPET -->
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
  min-height: 100vh;
  background: #ffffff;
  color: #111111;
  padding-top: 72px;
  padding-bottom: 120px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

/* 1. 9 Görselli Yatay Kaydırmalı Galeri (Ekranda 4 görünür) */
.gallery-outer {
  position: relative;
  padding: 0 28px;
}

.gallery-back-btn {
  position: absolute;
  top: 14px;
  left: 42px;
  z-index: 6;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(255, 255, 255, 0.92);
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* Görseller kaysa da sağ üstte sabit kalan model boy/beden bilgisi */
.model-info-fixed {
  position: absolute;
  top: 12px;
  right: 28px;
  z-index: 6;
  background: rgba(255, 255, 255, 0.92);
  color: #111111;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-align: center;
  padding: 6px 14px;
  pointer-events: none;
}

.strip-gallery {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  height: calc(100vh - 180px);
  min-height: 460px;
}

.strip-gallery::-webkit-scrollbar {
  display: none;
}

.gallery-tile {
  position: relative;
  flex: 0 0 calc((100% - 24px) / 4);
  height: 100%;
  background: #f4f4f4;
  overflow: hidden;
  border: 2px solid transparent;
  box-sizing: border-box;
  transition: border-color 0.25s ease;
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'%3E%3Ccircle cx='16' cy='16' r='12' fill='rgba(255,255,255,0.35)' stroke='%23111111' stroke-width='2'/%3E%3Cline x1='25' y1='25' x2='33' y2='33' stroke='%23111111' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") 16 16, zoom-in;
}

.gallery-tile:hover {
  border-color: #111111;
}

.tile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.gallery-tile:hover .tile-img {
  transform: scale(1.045);
}

.tile-actions {
  position: absolute;
  right: 44px;
  bottom: 18px;
  z-index: 6;
  display: flex;
  align-items: center;
  gap: 8px;
}

.view-style-btn {
  background: rgba(255, 255, 255, 0.9);
  color: #111111;
  text-decoration: none;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 11px 16px;
  border-radius: 4px;
}

.tile-fav-btn {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

/* 2. Ürün Detay & Malzeme (Tam Ekran) */
.details-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.9fr 1fr;
  gap: 56px;
  align-items: center;
  min-height: calc(100vh - 170px);
  padding: 64px 80px;
  border-bottom: 1px solid #f0f0f0;
  box-sizing: border-box;
}

.details-title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.15;
  margin-bottom: 10px;
}

.details-ref {
  font-size: 13px;
  font-weight: 500;
  color: #666666;
  margin-bottom: 34px;
}

.details-desc {
  font-size: 16px;
  line-height: 1.65;
  color: #111111;
  max-width: 420px;
  margin-bottom: 24px;
}

.details-tag {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #555555;
  margin-bottom: 42px;
}

.details-link {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  color: #111111;
}

.details-center {
  display: flex;
  justify-content: center;
}

.cutout-img {
  width: 280px;
  height: 360px;
  object-fit: cover;
  background: #ffffff;
}

.care-heading {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin-bottom: 20px;
}

.care-block {
  font-size: 15px;
  color: #111111;
  line-height: 1.6;
  margin-bottom: 24px;
}

.care-sub {
  font-weight: 600;
  margin-top: 8px;
}

.care-icons {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.care-ico-btn {
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: #111111;
  padding: 4px 4px 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s ease;
}

.care-ico-btn:hover,
.care-ico-btn.active {
  border-bottom-color: #111111;
}

.care-note {
  font-size: 13px;
  color: #666666;
  min-height: 20px;
  margin-bottom: 22px;
}

.care-text-link {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 13px;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  color: #111111;
}

.mt-block {
  margin-top: 40px;
}

.clickable-heading {
  display: block;
  border: none;
  background: transparent;
  padding: 0;
  color: #111111;
  cursor: pointer;
  text-align: left;
}

.free-ship-note {
  font-size: 15px;
  font-weight: 500;
  color: #00a6a6;
}

/* 3. Diğer Renkler (Tam Ekran 5 Eşit Sütun) */
.section-block {
  padding: 56px 48px 0;
}

.other-colors-section {
  min-height: calc(100vh - 170px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 48px 40px 64px;
  box-sizing: border-box;
}

.last-section {
  padding-bottom: 56px;
}

.section-heading {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin-bottom: 36px;
}

.other-colors-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 20px;
  width: 100%;
}

.other-color-card {
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.other-color-card img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  margin-bottom: 14px;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s ease;
}

.other-color-card.active img {
  border-bottom-color: #111111;
}

.other-color-card:hover span {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.other-color-card span {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
}

/* 4. #STRADILOOKS Kolajı */
.stradilooks-section {
  padding: 64px 48px 0;
}

.stradilooks-header {
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.stradilooks-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.stradilooks-desc {
  font-size: 12px;
  color: #444444;
  max-width: 420px;
  line-height: 1.5;
}

.stradilooks-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 10px;
}

.looks-left {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.looks-top-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.looks-bottom-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.looks-top-row img,
.looks-bottom-row img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
}

.looks-right img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.complete-grid,
.may-like-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px 14px;
}

/* SABİT ALT BAR */
.sticky-product-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 95;
  height: 98px;
  display: grid;
  grid-template-columns: 1.45fr 0.65fr 0.85fr 1.25fr;
  gap: 24px;
  align-items: center;
  padding: 14px 36px;
  background: #ffffff;
  border-top: 1px solid #ececec;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
}

.bar-product-title {
  font-size: 22px;
  font-weight: 600;
  line-height: 1.15;
  margin-bottom: 4px;
}

.more-info-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 12px;
  color: #333333;
  cursor: pointer;
}

.info-price {
  display: flex;
  flex-direction: column;
}

.current-price {
  font-size: 18px;
  font-weight: 500;
}

.old-price {
  font-size: 12px;
  color: #888888;
  text-decoration: line-through;
}

.bar-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.03em;
  margin-bottom: 8px;
}

.color-swatches {
  display: flex;
  gap: 10px;
}

.swatch-btn {
  width: 18px;
  height: 22px;
  border: 1px solid rgba(0, 0, 0, 0.15);
  cursor: pointer;
  padding: 0;
}

.swatch-btn.active {
  outline: 1.5px solid #111111;
  outline-offset: 2px;
}

.sizes-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.sizes-header .bar-label {
  margin-bottom: 0;
}

.measures-link {
  border: none;
  background: transparent;
  font-size: 11px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.sizes-row {
  display: flex;
  flex-wrap: nowrap;
  gap: 10px;
}

.size-chip {
  border: none;
  background: transparent;
  color: #111111;
  font-size: 13px;
  font-weight: 500;
  padding: 4px 6px;
  cursor: pointer;
  border-bottom: 1.5px solid transparent;
}

.size-chip:hover,
.size-chip.active {
  border-bottom-color: #111111;
  font-weight: 700;
}

/* Lightbox (Son Ekran Görüntüsüne Birebir) */
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: #ffffff;
  display: flex;
  flex-direction: column;
}

.lightbox-close {
  position: fixed;
  top: 22px;
  right: 32px;
  z-index: 310;
  border: none;
  background: transparent;
  font-size: 32px;
  font-weight: 300;
  color: #111111;
  cursor: pointer;
  line-height: 1;
}

.lightbox-thumbs {
  position: fixed;
  left: 32px;
  top: 24px;
  bottom: 92px;
  z-index: 305;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  scrollbar-width: none;
}

.lightbox-thumbs::-webkit-scrollbar {
  display: none;
}

.lb-thumb {
  width: 58px;
  height: 78px;
  padding: 0;
  border: 1.5px solid transparent;
  background: #f4f4f4;
  cursor: pointer;
  overflow: hidden;
  flex-shrink: 0;
}

.lb-thumb.active {
  border-color: #111111;
}

.lb-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.lightbox-stage {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
  padding: 20px 120px 92px;
}

.lightbox-main-img {
  max-height: calc(100vh - 110px);
  max-width: 100%;
  object-fit: contain;
  transition: transform 0.25s ease;
  transform-origin: center center;
}

.lightbox-zoom-controls {
  position: fixed;
  right: 32px;
  bottom: 100px;
  z-index: 310;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #ffffff;
}

.zoom-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  font-size: 22px;
  font-weight: 300;
  color: #111111;
  cursor: pointer;
}

.zoom-divider {
  width: 20px;
  height: 1px;
  background: #dcdcdc;
}

.lightbox-bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 310;
  height: 76px;
  background: #ffffff;
  border-top: 1px solid #ececec;
  padding: 0 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lb-bottom-left {
  display: flex;
  align-items: center;
  gap: 56px;
}

.lb-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.lb-price {
  font-size: 15px;
  font-weight: 600;
}

.lb-size-wrap {
  position: relative;
}

.lb-size-trigger {
  border: none;
  background: transparent;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #111111;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
}

.lb-size-menu {
  position: absolute;
  right: 0;
  bottom: 36px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  min-width: 120px;
}

.lb-size-option {
  border: none;
  background: #ffffff;
  padding: 10px 16px;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
}

.lb-size-option:hover {
  background: #f5f5f5;
}

/* Ortada Açılan Modallar */
.center-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 260;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.center-modal {
  position: relative;
  background: #ffffff;
  color: #111111;
  border-radius: 8px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  max-height: 82vh;
  overflow: hidden;
  width: 100%;
}

.center-modal-close {
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 5;
  border: none;
  background: transparent;
  font-size: 26px;
  line-height: 1;
  color: #111111;
  cursor: pointer;
}

.modal-big-title {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
}

/* 1. Mağaza Stok Modalı */
.store-modal {
  max-width: 780px;
  padding: 40px;
}

.store-modal-grid {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 36px;
  align-items: start;
}

.store-img-box {
  background: #f0f0f0;
  aspect-ratio: 3 / 3.8;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  margin-bottom: 12px;
}

.store-img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.store-prod-title {
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 4px;
}

.store-prod-ref {
  font-size: 11px;
  color: #777777;
}

.modal-sub-heading {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  margin: 22px 0 12px;
}

.mt-store {
  margin-top: 32px;
}

.store-size-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.store-size-btn {
  min-width: 68px;
  padding: 10px 12px;
  border: 1px solid #d4d4d4;
  background: #ffffff;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.store-size-btn.active {
  border-color: #111111;
  background: #111111;
  color: #ffffff;
}

.store-search-line {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #111111;
  padding-bottom: 8px;
}

.store-search-line input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 13px;
  background: transparent;
}

/* 2. Çevresel / Bakım Modalı */
.eco-modal {
  max-width: 820px;
  padding: 40px 44px;
  overflow-y: auto;
}

.eco-title {
  max-width: 580px;
  margin-bottom: 32px;
}

.eco-modal-grid {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 32px;
}

.eco-tabs {
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: flex-start;
}

.eco-tab-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 13px;
  font-weight: 700;
  color: #b0b0b0;
  text-align: left;
  cursor: pointer;
}

.eco-tab-btn.active {
  color: #111111;
}

.eco-sec-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 14px;
}

.eco-comp-text {
  font-size: 13px;
  line-height: 1.55;
  color: #222222;
}

.mt-sm {
  margin-top: 8px;
}

.mt-lg {
  margin-top: 28px;
}

.eco-care-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.eco-care-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #222222;
}

/* 3. Gönderi & İade Modalı */
.ship-modal {
  max-width: 760px;
}

.ship-modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  min-height: 460px;
}

.ship-modal-left img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ship-modal-right {
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
  max-height: 82vh;
}

.ship-tabs {
  display: flex;
  gap: 18px;
  margin-bottom: 20px;
}

.ship-tab-btn {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 22px;
  font-weight: 700;
  color: #c2c2c2;
  cursor: pointer;
}

.ship-tab-btn.active {
  color: #111111;
}

.ship-scroll-body {
  overflow-y: auto;
  padding-right: 8px;
}

.ship-lead {
  font-size: 13px;
  color: #222222;
  line-height: 1.5;
  margin-bottom: 18px;
}

.ship-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 12px;
}

.ship-row strong {
  display: block;
  color: #111111;
  white-space: nowrap;
}

.ship-row span {
  display: block;
  color: #777777;
  margin-top: 2px;
}

.ship-help {
  margin-top: 20px;
  font-size: 12px;
  color: #222222;
}

@media (max-width: 1024px) {
  .gallery-tile {
    flex: 0 0 calc((100% - 8px) / 2);
  }
  .details-grid,
  .stradilooks-grid {
    grid-template-columns: 1fr;
    padding-left: 24px;
    padding-right: 24px;
  }
  .other-colors-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .sticky-product-bar {
    height: auto;
    grid-template-columns: 1fr 1fr;
    padding: 12px 16px;
  }
}

@media (max-width: 640px) {
  .gallery-tile {
    flex: 0 0 100%;
  }
  .gallery-outer {
    padding: 0 12px;
  }
  .section-block,
  .other-colors-section,
  .stradilooks-section {
    padding-left: 16px;
    padding-right: 16px;
  }
  .other-colors-grid,
  .complete-grid,
  .may-like-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>