<script setup lang="ts">
import type { ApiResponse, Product } from '../types'

const config = useRuntimeConfig()

const { data: productsRes } = await useFetch<ApiResponse<Product[]>>(
  `${config.public.apiBase}/products`
)

const products = computed(() => productsRes.value?.data ?? [])

// 3'lü otomatik Hero Slider
const currentSlide = ref(0)
const totalSlides = 3
let slideTimer: ReturnType<typeof setInterval> | null = null

function startAutoSlide() {
  stopAutoSlide()
  slideTimer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % totalSlides
  }, 4500)
}

function stopAutoSlide() {
  if (slideTimer) {
    clearInterval(slideTimer)
    slideTimer = null
  }
}

function goToSlide(index: number) {
  currentSlide.value = index
  startAutoSlide()
}

// Videolu KEY ITEMS / LOOK 01 - 06
const looks = [
  { id: 1, label: 'LOOK 01', poster: 'https://picsum.photos/seed/look-01/600/900', video: '/videos/look-01.mp4' },
  { id: 2, label: 'LOOK 02', poster: 'https://picsum.photos/seed/look-02/600/900', video: '/videos/look-02.mp4' },
  { id: 3, label: 'LOOK 03', poster: 'https://picsum.photos/seed/look-03/600/900', video: '/videos/look-03.mp4' },
  { id: 4, label: 'LOOK 04', poster: 'https://picsum.photos/seed/look-04/600/900', video: '/videos/look-04.mp4' },
  { id: 5, label: 'LOOK 05', poster: 'https://picsum.photos/seed/look-05/600/900', video: '/videos/look-05.mp4' },
  { id: 6, label: 'LOOK 06', poster: 'https://picsum.photos/seed/look-06/600/900', video: '/videos/look-06.mp4' }
]

// SANA ÖZEL SON YENİLİKLER (10 Ürün - Yatay Sürüklemeli)
const latestItems = [
  { id: 1, slug: 'd80-barrel-fit-jean', title: 'D80 barrel fit jean', price: '2.190,00 TL', image: '/images/latest/latest-01.jpg', colors: [], extraColors: 0, sizes: ['32', '34', '36', '38', '40'] },
  { id: 2, slug: 'dik-yakali-balon-ceket', title: 'Dik yakalı balon ceket', price: '2.190,00 TL', image: '/images/latest/latest-02.jpg', colors: ['#7d8c99'], extraColors: 7, sizes: ['XS', 'S', 'M', 'L'] },
  { id: 3, slug: 'deri-topuklu-bot', title: 'Deri topuklu bot', price: '3.990,00 TL', image: '/images/latest/latest-03.jpg', colors: [], extraColors: 0, sizes: ['36', '37', '38', '39', '40'] },
  { id: 4, slug: 'uzun-kollu-henley-tshirt', title: 'Uzun kollu henley t-shirt', price: '1.290,00 TL', image: '/images/latest/latest-04.jpg', colors: [], extraColors: 0, sizes: ['XS', 'S', 'M', 'L'] },
  { id: 5, slug: 'suni-deri-duz-stretch-bot', title: 'Suni deri düz stretch bot', price: '2.190,00 TL', image: '/images/latest/latest-05.jpg', colors: ['#008c8c'], extraColors: 3, sizes: ['36', '37', '38', '39', '40'] },
  { id: 6, slug: 'd92-straight-fit-genis-paca-jean', title: 'D92 Straight fit geniş paça jean', price: '1.990,00 TL', image: '/images/latest/latest-06.jpg', colors: ['#000000', '#2d0a10'], extraColors: 0, sizes: ['32', '34', '36', '38', '40'] },
  { id: 7, slug: 'suni-deri-topuklu-bot', title: 'Suni deri topuklu bot', price: '3.990,00 TL', image: '/images/latest/latest-07.jpg', colors: ['#6c7a89'], extraColors: 10, sizes: ['35', '36', '37', '38', '39', '40', '41'] },
  { id: 8, slug: 'd80-barrel-fit-jean-2', title: 'D80 barrel fit jean', price: '2.190,00 TL', image: '/images/latest/latest-08.jpg', colors: [], extraColors: 0, sizes: ['32', '34', '36', '38', '40'] },
  { id: 9, slug: 'dik-yaka-kase-ceket', title: 'Dik yaka kaşe ceket', price: '2.890,00 TL', image: '/images/latest/latest-09.jpg', colors: [], extraColors: 0, sizes: ['XS', 'S', 'M', 'L'] },
  { id: 10, slug: 'kivrik-belli-duz-kesim-pantolon', title: 'Kıvrık belli düz kesim pantolon', price: '1.690,00 TL', image: '/images/latest/latest-10.jpg', colors: [], extraColors: 0, sizes: ['XS', 'S', 'M', 'L'] }
]

// Fare ile tutup sürükleme (Drag-to-Scroll)
const carouselRef = ref<HTMLElement | null>(null)
let isDragging = false
let startX = 0
let scrollLeftStart = 0
let hasMoved = false

function onDragStart(e: MouseEvent) {
  if (!carouselRef.value) return
  isDragging = true
  hasMoved = false
  startX = e.pageX - carouselRef.value.offsetLeft
  scrollLeftStart = carouselRef.value.scrollLeft
}

function onDragMove(e: MouseEvent) {
  if (!isDragging || !carouselRef.value) return
  e.preventDefault()
  const x = e.pageX - carouselRef.value.offsetLeft
  const walk = (x - startX) * 1.4
  if (Math.abs(walk) > 5) hasMoved = true
  carouselRef.value.scrollLeft = scrollLeftStart - walk
}

function onDragEnd() {
  isDragging = false
}

function onCardClick(e: MouseEvent) {
  if (hasMoved) {
    e.preventDefault()
  }
}

// Bülten formu
const newsletterEmail = ref('')
const newsletterSaved = ref(false)

function handleSubscribe() {
  if (!newsletterEmail.value.trim()) return
  newsletterSaved.value = true
  newsletterEmail.value = ''
}

onMounted(() => {
  startAutoSlide()
})

onUnmounted(() => {
  stopAutoSlide()
})

useSeoMeta({
  title: 'Stradivarius Türkiye | Yeni Sezon Kadın Giyim',
  description: 'Yeni sezon ceket, jean, elbise, strteen ve casual sport koleksiyonları.'
})
</script>

<template>
  <div class="home-page">
    <!-- 1. Hero Slider -->
    <section class="hero-slider">
      <div
        class="slides-track"
        :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
      >
        <div class="slide slide-strad">
          <div class="split-bg">
            <div class="bg-half" style="background-image: url('https://picsum.photos/seed/strad-hero-1/1000/1300')" />
            <div class="bg-half" style="background-image: url('https://picsum.photos/seed/strad-hero-2/1000/1300')" />
          </div>
          <h1 class="title-strad">STRADIVARIUS</h1>
          <NuxtLink to="/category/kadin-ceket" class="corner-label">YENİ</NuxtLink>
        </div>

        <div class="slide slide-teen">
          <div class="full-bg" style="background-image: url('https://picsum.photos/seed/strteen-hero/1600/1100')" />
          <NuxtLink to="/category/elbise" class="slide-link-center">
            <span class="title-teen">
              <strong class="teen-bold">str</strong><span class="teen-light">teen</span>
            </span>
          </NuxtLink>
        </div>

        <div class="slide slide-sport">
          <div class="split-bg">
            <div class="bg-half" style="background-image: url('https://picsum.photos/seed/sport-hero-1/1000/1300')" />
            <div class="bg-half" style="background-image: url('https://picsum.photos/seed/sport-hero-2/1000/1300')" />
          </div>
          <NuxtLink to="/category/triko" class="slide-link-center">
            <span class="title-sport">
              <span>CASUAL</span>
              <span>SPORT</span>
            </span>
          </NuxtLink>
        </div>
      </div>

      <div class="slider-dots">
        <button
          v-for="i in totalSlides"
          :key="i"
          class="dot-btn"
          :class="{ active: currentSlide === i - 1 }"
          :aria-label="`Slayt ${i}`"
          @click="goToSlide(i - 1)"
        />
      </div>
    </section>

    <!-- 2. İkili Bölüm: TOP - BODY | JEAN -->
    <section class="split-row">
      <NuxtLink to="/category/triko" class="split-card card-top">
        <span class="corner-label">TOP - BODY</span>
      </NuxtLink>
      <NuxtLink to="/category/pantolon" class="split-card card-jean">
        <span class="corner-label">JEAN</span>
      </NuxtLink>
    </section>

    <!-- 3. Tekli Bölüm: PARTİ -->
    <section class="full-banner banner-party">
      <NuxtLink to="/category/elbise" class="banner-link-overlay">
        <span class="corner-label">PARTİ</span>
      </NuxtLink>
    </section>

    <!-- 4. İkili Bölüm: AYAKKABI | KABAN -->
    <section class="split-row">
      <NuxtLink to="/category/ayakkabi" class="split-card card-shoes">
        <span class="corner-label">AYAKKABI</span>
      </NuxtLink>
      <NuxtLink to="/category/kadin-ceket" class="split-card card-coat">
        <span class="corner-label">KABAN</span>
      </NuxtLink>
    </section>

    <!-- 5. Tekli Bölüm: KAZAK VE HIRKA -->
    <section class="full-banner banner-knitwear">
      <NuxtLink to="/category/triko" class="banner-link-overlay">
        <span class="corner-label">KAZAK VE HIRKA</span>
      </NuxtLink>
    </section>

    <!-- 6. Tekli Bölüm: ÇANTA -->
    <section class="full-banner banner-bag">
      <NuxtLink to="/category/canta" class="banner-link-overlay">
        <span class="corner-label">ÇANTA</span>
      </NuxtLink>
    </section>

    <!-- 7. Tekli Bölüm: HEDİYE REHBERİ -->
    <section class="full-banner banner-gift">
      <NuxtLink to="/campaigns" class="banner-link-overlay">
        <span class="corner-label">HEDİYE REHBERİ</span>
      </NuxtLink>
    </section>

    <!-- 8. THE STYLE EDIT / KEY ITEMS (Videolu LOOK 01 - 06) -->
    <section class="key-items-section">
      <div class="key-items-header">
        <div>
          <p class="key-kicker">THE STYLE EDIT</p>
          <h2 class="key-title">KEY ITEMS</h2>
        </div>
        <div class="key-header-right">
          <p class="key-quote">Bir satın alma işleminden fazlası, bir yatırım.</p>
          <NuxtLink to="/category/kadin-ceket" class="underlined-link">
            DAHA FAZLA GÖRÜNÜM KEŞFET
          </NuxtLink>
        </div>
      </div>

      <div class="looks-grid">
        <NuxtLink
          v-for="look in looks"
          :key="look.id"
          to="/category/kadin-ceket"
          class="look-card"
        >
          <div class="look-media-wrap">
            <video
              v-if="look.video"
              class="look-video"
              :poster="look.poster"
              autoplay
              loop
              muted
              playsinline
            >
              <source :src="look.video" type="video/mp4" />
            </video>
            <img
              v-else
              :src="look.poster"
              :alt="look.label"
              class="look-video look-animated"
            />
          </div>
          <p class="look-label">{{ look.label }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- 9. SANA ÖZEL SON YENİLİKLER -->
    <section class="latest-section">
      <h2 class="latest-title">SANA ÖZEL SON YENİLİKLER</h2>

      <div
        ref="carouselRef"
        class="latest-carousel"
        @mousedown="onDragStart"
        @mousemove="onDragMove"
        @mouseup="onDragEnd"
        @mouseleave="onDragEnd"
      >
        <article
          v-for="item in latestItems"
          :key="item.id"
          class="latest-card"
        >
          <NuxtLink :to="`/product/${item.slug}`" draggable="false" @click="onCardClick">
            <div class="image-wrap">
              <img
                :src="item.image"
                :alt="item.title"
                class="product-image"
                draggable="false"
              />
              <div class="sizes-hover">
                <p class="sizes-heading">BEDENLER</p>
                <div class="sizes-row">
                  <span v-for="s in item.sizes" :key="s">{{ s }}</span>
                </div>
              </div>
            </div>

            <div class="product-info">
              <div class="product-title-row">
                <div v-if="item.colors.length" class="color-swatches">
                  <span
                    v-for="(c, idx) in item.colors"
                    :key="idx"
                    class="swatch"
                    :style="{ backgroundColor: c }"
                  />
                  <span v-if="item.extraColors" class="swatch-more">+{{ item.extraColors }}</span>
                </div>
                <h3 class="product-title">{{ item.title }}</h3>
              </div>
              <p class="product-price">{{ item.price }}</p>
            </div>
          </NuxtLink>
        </article>
      </div>

      <!-- Alt Kayan Kargo Şeridi -->
      <div class="shipping-marquee">
        <div class="marquee-track">
          <span v-for="n in 6" :key="n" class="marquee-item">
            2599 TL ve üzeri siparişlerde ücretsiz kargo ** &nbsp;·&nbsp; Mağazaya ücretsiz kargo &nbsp;·&nbsp;
          </span>
        </div>
      </div>
    </section>

    <!-- 10. Siyah Bölüm: #STRADILOOKS + THE COLLECTIVE + Bülten -->
    <section class="dark-community-section">
      <!-- #STRADILOOKS -->
      <div class="stradilooks-row">
        <div class="mosaic-single">
          <img
            src="/images/stradilooks-mosaic.png"
            alt="#STRADILOOKS"
            class="mosaic-single-img"
          />
        </div>

        <div class="stradilooks-text">
          <h2 class="dark-heading stradilooks-heading">#STRADILOOKS</h2>
          <p class="dark-desc">
            En iyi kıyafetinle bize ilham ver! Stradivarius stillerini #stradilooks etiketiyle ve @stradivarius'tan bahsederek paylaş.
          </p>
          <NuxtLink to="/campaigns" class="dark-underlined">DAHA FAZLASINI KEŞFEDİN</NuxtLink>
        </div>
      </div>

      <!-- THE COLLECTIVE -->
      <div class="collective-row">
        <div class="collective-text">
          <h2 class="dark-heading collective-heading">THE COLLECTIVE</h2>
          <p class="dark-desc">
            En moda olan mekanlar ve favori insanlarımız. Senin şehrin de bir sonraki olabilir
          </p>
          <NuxtLink to="/about" class="dark-underlined">KEŞFET</NuxtLink>
        </div>
        <div class="collective-single">
          <img
            src="/images/collective-strip.png"
            alt="The Collective"
            class="collective-single-img"
          />
        </div>
      </div>

      <!-- Bülten Aboneliği -->
      <div class="newsletter-row">
        <div class="newsletter-text">
          <h2 class="dark-heading newsletter-heading">EN YENİ TRENDLERİ VE ÖZEL FIRSATLARI KAÇIRMA</h2>
          <p class="dark-desc newsletter-desc">
            Şimdi abone ol, modaya dair son haberler ve öneriler e-posta adresine gelsin.
          </p>
        </div>
        <form class="newsletter-form" @submit.prevent="handleSubscribe">
          <input
            v-model="newsletterEmail"
            type="email"
            placeholder="Email"
            required
            class="newsletter-input"
          />
          <button type="submit" class="newsletter-btn">
            {{ newsletterSaved ? 'ABONE OLUNDU ✓' : 'ŞİMDİ ABONE OL' }}
          </button>
          <span class="newsletter-cancel">Aboneliği iptal etmek istiyorum</span>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero Slider */
.hero-slider {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.slides-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.slide {
  position: relative;
  min-width: 100%;
  height: 100%;
}

.split-bg {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  height: 100%;
}

.bg-half,
.full-bg {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}

.slide-link-center {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title-strad {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(44px, 11.5vw, 180px);
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #ffffff;
  pointer-events: none;
}

.title-teen {
  font-size: clamp(72px, 18vw, 240px);
  color: #ffffff;
  letter-spacing: -0.04em;
  line-height: 1;
}

.teen-bold {
  font-weight: 800;
  font-style: italic;
}

.title-sport {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: clamp(58px, 14vw, 190px);
  font-weight: 900;
  line-height: 0.86;
  color: #ffffff;
}

.slider-dots {
  position: absolute;
  bottom: 52px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 10;
}

.dot-btn {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.55);
  transition: width 0.3s ease;
}

.dot-btn.active {
  width: 36px;
  background: #ffffff;
}

.corner-label {
  position: absolute;
  bottom: 52px;
  left: 32px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #ffffff;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35);
}

.dark-label {
  color: #111111;
  text-shadow: none;
}

/* Kampanya Alanları */
.split-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 90vh;
}

.split-card,
.full-banner {
  position: relative;
  display: block;
  background-size: cover;
  background-position: center;
}

.full-banner {
  height: 92vh;
  width: 100%;
}

.banner-link-overlay {
  display: block;
  width: 100%;
  height: 100%;
}

.card-top { background-image: url('https://picsum.photos/seed/strad-top/900/1200'); }
.card-jean { background-image: url('https://picsum.photos/seed/strad-jean/900/1200'); }
.banner-party { background-image: url('https://picsum.photos/seed/strad-party/1600/1100'); }
.card-shoes { background-image: url('https://picsum.photos/seed/strad-shoes/900/1200'); }
.card-coat { background-image: url('https://picsum.photos/seed/strad-coat/900/1200'); }
.banner-knitwear { background-image: url('https://picsum.photos/seed/strad-knitwear/1600/1100'); }
.banner-bag { background-image: url('https://picsum.photos/seed/strad-bag/1600/1100'); }
.banner-gift { background-image: url('https://picsum.photos/seed/strad-gift/1600/1100'); }

/* KEY ITEMS (Videolu LOOK 01-06) */
.key-items-section {
  padding: 56px 0;
  background: #ffffff;
}

.key-items-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
  padding: 0 28px;
  gap: 16px;
}

.key-kicker {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: #555;
}

.key-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.key-header-right {
  text-align: right;
  font-size: 12px;
}

.key-quote {
  color: #333;
  margin-bottom: 6px;
}

.underlined-link {
  font-size: 11px;
  text-decoration: underline;
  letter-spacing: 0.06em;
}

.looks-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  padding: 0 28px;
}

.look-media-wrap {
  position: relative;
  background: #7b8485;
  aspect-ratio: 1 / 3.2;
  overflow: hidden;
}

.look-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.look-card:first-child .look-video {
  transform: translateY(-28px);
  clip-path: inset(0 0 2px 0);
}

.look-animated {
  animation: lookMotion 10s ease-in-out infinite alternate;
  will-change: transform;
}

.look-card:nth-child(even) .look-animated {
  animation-delay: -5s;
}

@keyframes lookMotion {
  0% {
    transform: scale(1) translateY(0);
  }
  100% {
    transform: scale(1.09) translateY(-10px);
  }
}

/* LOOK 01 - 06 yazıları */
.look-label {
  text-align: center;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: #111111;
  margin-top: 12px;
}

/* SANA ÖZEL SON YENİLİKLER bölümünün arka planı (orijinaldeki açık gri) */
.latest-section {
  padding: 48px 0 0;
  background: #f0f0f0;
  overflow: hidden;
}

/* Başlık: daha büyük, hafif dar ve net */
.latest-title {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #111111;
  margin-bottom: 24px;
  padding: 0 28px;
}

.latest-carousel {
  display: flex;
  overflow-x: auto;
  gap: 0;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
  user-select: none;
}

.latest-carousel:active {
  cursor: grabbing;
}

.latest-carousel::-webkit-scrollbar {
  display: none;
}

.latest-card {
  flex: 0 0 27%;
  min-width: 260px;
}

.image-wrap {
  position: relative;
  overflow: hidden;
  background: #efefef;
}

/* Üzerine gelince titreme yapmadan incecik siyah çerçeve */
.latest-card:hover .image-wrap {
  outline: 1px solid #111111;
  outline-offset: -1px;
}

.product-image {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  pointer-events: none;
}

.sizes-hover {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  background: rgba(255, 255, 255, 0.94);
  padding: 12px;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.2s ease;
  text-align: center;
}

.latest-card:hover .sizes-hover {
  opacity: 1;
  transform: translateY(0);
}

.sizes-heading {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  margin-bottom: 6px;
}

.sizes-row {
  display: flex;
  justify-content: center;
  gap: 10px;
  font-size: 11px;
}

.product-info {
  padding: 14px 16px 24px;
}

.product-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.color-swatches {
  display: flex;
  align-items: center;
  gap: 3px;
}

.swatch {
  width: 10px;
  height: 10px;
  display: inline-block;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.swatch-more {
  font-size: 11px;
  color: #666;
  margin-left: 2px;
}

.product-title {
  font-size: 13px;
  font-weight: 400;
  color: #111;
}

.product-price {
  font-size: 13px;
  font-weight: 700;
  color: #111;
}

/* Alt Kayan Kargo Şeridi */
.shipping-marquee {
  border-top: 1px solid #f0f0f0;
  padding: 10px 0;
  overflow: hidden;
  white-space: nowrap;
  background: #ffffff;
}

.marquee-track {
  display: inline-flex;
  animation: marqueeScroll 28s linear infinite;
}

.marquee-item {
  font-size: 12px;
  color: #111;
  letter-spacing: 0.01em;
}

@keyframes marqueeScroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Siyah Topluluk & Bülten Bölümü */
.dark-community-section {
  background: #000000;
  color: #ffffff;
  padding: 72px 48px 48px;
}

.dark-heading {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-size: clamp(32px, 3.8vw, 52px);
  font-weight: 600;
  letter-spacing: 0.03em;
  line-height: 1.08;
  margin-bottom: 20px;
}

.dark-desc {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-size: 16px;
  color: #e5e5e5;
  line-height: 1.55;
  margin-bottom: 24px;
}

.dark-underlined {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* #STRADILOOKS (Tek Görsel + Üst Hizalı İnce Başlık) */
.stradilooks-row {
  display: grid;
  grid-template-columns: 1.55fr 0.85fr;
  gap: 28px;
  align-items: flex-start;
  max-width: 1120px;
  margin: 0 auto 80px;
}

.mosaic-single {
  width: 100%;
}

.mosaic-single-img {
  width: 100%;
  height: auto;
  display: block;
}

.stradilooks-text {
  padding-top: 4px;
  max-width: 300px;
}

.stradilooks-row .stradilooks-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 38px;
  font-weight: 300;
  letter-spacing: 0.02em;
  line-height: 1.05;
  margin-bottom: 16px;
}

/* THE COLLECTIVE (Tek Satır Kalın Başlık + 3 Satır Açıklama) */
.collective-row {
  display: grid;
  grid-template-columns: 0.95fr 1.45fr;
  gap: 36px;
  align-items: flex-start;
  max-width: 1120px;
  margin: 0 auto 80px;
}

.collective-text {
  padding-top: 4px;
}

.collective-row .collective-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.05;
  white-space: nowrap;
  margin-bottom: 18px;
}

.collective-text .dark-desc {
  max-width: 280px;
}

.collective-single {
  width: 100%;
}

.collective-single-img {
  width: 100%;
  height: auto;
  display: block;
}

/* Bülten Aboneliği */
.newsletter-row {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 64px;
  align-items: flex-start;
  max-width: 1120px;
  margin: 0 auto 24px;
}

.newsletter-row .newsletter-heading {
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1.15;
  margin-bottom: 18px;
}

.newsletter-row .newsletter-desc {
  max-width: 440px;
  font-size: 14px;
  color: #e5e5e5;
  line-height: 1.5;
  margin-bottom: 0;
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 8px;
}

.newsletter-input {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.75);
  padding: 10px 4px;
  color: #ffffff;
  font-size: 13px;
  outline: none;
}

.newsletter-input::placeholder {
  color: #d4d4d4;
}

.newsletter-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 4px;
  color: #ffffff;
  padding: 13px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.newsletter-btn:hover {
  background: #ffffff;
  color: #000000;
}

.newsletter-cancel {
  font-size: 11px;
  text-decoration: underline;
  color: #d4d4d4;
  cursor: pointer;
}

@media (max-width: 1024px) {
  .looks-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .stradilooks-row,
  .collective-row,
  .newsletter-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .split-bg,
  .split-row {
    grid-template-columns: 1fr;
  }
  .looks-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>