<script setup lang="ts">
import type { CatalogProduct } from '~/components/molecules/ProductCard.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug || 'giyim'))

const categoryTitles: Record<string, string> = {
  giyim: 'GİYİM',
  jean: 'JEAN',
  pantolon: 'PANTOLON',
  'kadin-ceket': 'CEKETLER VE TRENÇKOTLAR',
  kaban: 'KABAN',
  'suni-kurk': 'SUNİ KÜRK',
  'kazak-hirka': 'KAZAK VE HIRKA',
  triko: 'TRİKO',
  sweatshirt: 'SWEATSHİRT',
  elbise: 'ELBİSE',
  'top-body': 'TOP VE BODY',
  tisort: 'TİŞÖRT',
  'gomlek-bluz': 'GÖMLEK VE BLUZ',
  etek: 'ETEK',
  'sort-bermuda': 'ŞORT VE BERMUDA',
  party: 'PARTY',
  basics: 'BASİCS',
  'ikili-takimlar': 'İKİLİ TAKIMLAR',
  ayakkabi: 'AYAKKABI',
  'ayakkabi-yeni': 'YENİ AYAKKABI',
  'cizme-bot': 'ÇİZME | BOT',
  'topuklu-ayakkabi': 'TOPUKLU AYAKKABI',
  'duz-ayakkabi': 'DÜZ AYAKKABI',
  babet: 'BABET',
  makosen: 'MAKOSEN',
  'spor-ayakkabi': 'SPOR AYAKKABI',
  sandalet: 'SANDALET',
  'deri-ayakkabi': 'DERİ AYAKKABI',
  'party-ayakkabi': 'PARTY AYAKKABI',
  'holiday-shoes-guide': 'HOLIDAY SHOES GUIDE',
  'everyday-shoes': 'EVERYDAY SHOES',
  'the-boot-guide': 'THE BOOT GUIDE',
  aksesuar: 'AKSESUAR',
  'kis-aksesuarlari': 'KIŞ AKSESUARLARI',
  'party-aksesuar': 'PARTY AKSESUAR',
  canta: 'ÇANTA',
  cuzdan: 'CÜZDAN',
  bijuteri: 'BİJUTERİ',
  'balaklava-atki': 'BALAKLAVALAR | ATKILAR',
  kemer: 'KEMER',
  'sapka-bere': 'ŞAPKA VE BERE',
  'sac-aksesuari': 'SAÇ AKSESUARI',
  'gunes-gozlugu': 'GÜNEŞ GÖZLÜĞÜ',
  parfum: 'PARFÜM'
}

const pageTitle = computed(
  () => categoryTitles[slug.value] ?? slug.value.replace(/-/g, ' ').toUpperCase()
)

useSeoMeta({
  title: () => `${pageTitle.value} | Stradivarius`,
  description: () => `${pageTitle.value} kategorisindeki en yeni Stradivarius ürünlerini keşfedin.`
})

const mockProducts: CatalogProduct[] = [
  { id: 1, slug: 'd92-straight-fit-genis-paca-jean', title: 'D92 Straight fit geniş paça jean', price: 1990, image: '/images/latest/latest-06.jpg', category: 'jean', badge: 'YENİ' },
  { id: 2, slug: 'd80-barrel-fit-jean', title: 'D80 barrel fit jean', price: 2190, image: '/images/latest/latest-01.jpg', category: 'jean' },
  { id: 3, slug: 'ayarlanabilir-dugmeli-kisa-paca-pantolon', title: 'Ayarlanabilir düğmeli klasik pantolon', price: 1890, image: '/images/latest/latest-10.jpg', category: 'pantolon' },
  { id: 4, slug: 'd91-dusuk-bel-genis-paca-jean', title: 'D91 düşük bel geniş paça jean', price: 1590, oldPrice: 1990, image: '/images/latest/latest-08.jpg', category: 'jean', badge: 'İNDİRİM' },
  { id: 5, slug: 'leopar-desenli-flok-baskili-jean', title: 'Leopar desenli flok baskılı jean', price: 2890, image: '/images/latest/latest-09.jpg', category: 'pantolon' },
  { id: 6, slug: 'suni-kurk-detayli-kaban', title: 'Suni kürk detaylı kaban', price: 3290, image: '/images/latest/latest-01.jpg', category: 'kaban', badge: 'YENİ' },
  { id: 7, slug: 'oversize-trenckot', title: 'Oversize kuşaklı trençkot', price: 2790, image: '/images/latest/latest-06.jpg', category: 'kadin-ceket' },
  { id: 8, slug: 'kisa-party-elbise', title: 'Siyah mini party elbise', price: 1490, oldPrice: 1890, image: '/images/latest/latest-10.jpg', category: 'elbise', badge: 'İNDİRİM' }
]

const sortBy = ref<'default' | 'price-asc' | 'price-desc'>('default')
const onlyDiscount = ref(false)
const favorites = ref<number[]>([])

function toggleFavorite(id: number) {
  if (favorites.value.includes(id)) {
    favorites.value = favorites.value.filter((item) => item !== id)
  } else {
    favorites.value.push(id)
  }
}

const displayedProducts = computed(() => {
  let list = mockProducts.filter(
    (p) => slug.value === 'giyim' || slug.value === 'ayakkabi' || slug.value === 'aksesuar' || p.category === slug.value
  )

  // Henüz o alt kategoriye özel ürün eklenmediyse boş kalmasın diye örnek listeyi göster
  if (list.length === 0) {
    list = [...mockProducts]
  }

  if (onlyDiscount.value) {
    list = list.filter((p) => !!p.oldPrice)
  }

  if (sortBy.value === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price)
  }

  return list
})
</script>

<template>
  <section class="category-page">
    <!-- Üst Başlık ve Filtre Barı -->
    <div class="category-header">
      <div class="header-left">
        <p class="breadcrumb">
          <NuxtLink to="/">ANASAYFA</NuxtLink>
          <span> / </span>
          <span>{{ pageTitle }}</span>
        </p>
        <h1 class="category-title">{{ pageTitle }}</h1>
        <span class="product-count">{{ displayedProducts.length }} ürün</span>
      </div>

      <div class="header-controls">
        <label class="discount-toggle">
          <input v-model="onlyDiscount" type="checkbox" />
          <span>Sadece İndirimliler</span>
        </label>

        <select v-model="sortBy" class="sort-select" aria-label="Sıralama">
          <option value="default">Sıralama: Önerilen</option>
          <option value="price-asc">Fiyat: Artan</option>
          <option value="price-desc">Fiyat: Azalan</option>
        </select>
      </div>
    </div>

    <!-- Ürün Izgarası -->
    <div v-if="displayedProducts.length > 0" class="products-grid">
      <MoleculesProductCard
        v-for="product in displayedProducts"
        :key="product.id"
        :product="product"
        :is-favorite="favorites.includes(product.id)"
        @toggle-favorite="toggleFavorite"
      />
    </div>

    <!-- Boş Durum -->
    <div v-else class="empty-state">
      <p>Bu filtreye uygun ürün bulunamadı.</p>
      <button type="button" class="reset-btn" @click="onlyDiscount = false; sortBy = 'default'">
        Filtreleri Temizle
      </button>
    </div>
  </section>
</template>

<style scoped>
.category-page {
  min-height: 80vh;
  background: #ffffff;
  color: #111111;
  padding: 110px 32px 72px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.category-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 24px;
  margin-bottom: 28px;
  border-bottom: 1px solid #ececec;
}

.breadcrumb {
  font-size: 11px;
  color: #767676;
  margin-bottom: 8px;
  letter-spacing: 0.04em;
}

.breadcrumb a {
  color: #767676;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.category-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 4px;
}

.product-count {
  font-size: 12px;
  color: #666666;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 18px;
}

.discount-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  cursor: pointer;
}

.sort-select {
  border: 1px solid #d4d4d4;
  background: #ffffff;
  color: #111111;
  padding: 8px 12px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 12px;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 14px;
}

.empty-state {
  text-align: center;
  padding: 64px 16px;
  font-size: 14px;
  color: #555555;
}

.reset-btn {
  margin-top: 14px;
  border: 1px solid #111111;
  background: #111111;
  color: #ffffff;
  padding: 10px 22px;
  font-size: 12px;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .category-page {
    padding: 96px 16px 56px;
  }
  .products-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 10px;
  }
}
</style>