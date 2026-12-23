<script setup lang="ts">
interface SuggestedItem {
  id: number
  slug: string
  title: string
  price: number
  image: string
  tag: string
}

interface Props {
  isOpen: boolean
  addedImage: string
  addedTitle: string
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const suggestedItems: SuggestedItem[] = [
  { id: 101, slug: 'd92-straight-fit-genis-paca-jean', title: 'Korse tarzı üst', price: 1390, image: '/images/latest/latest-06.jpg', tag: 'Night Out' },
  { id: 102, slug: 'd80-barrel-fit-jean-1', title: 'Yan yırtmaçlı şort etek', price: 1390, image: '/images/latest/latest-01.jpg', tag: 'Night Out' },
  { id: 103, slug: 'ayarlanabilir-dugmeli-kisa-paca-pantolon', title: 'Bağcıklı korse', price: 1890, image: '/images/latest/latest-10.jpg', tag: 'Night Out' },
  { id: 104, slug: 'd91-dusuk-bel-genis-paca-jean', title: 'Dantel askılı body', price: 1090, image: '/images/latest/latest-08.jpg', tag: 'Party' },
  { id: 105, slug: 'd92-straight-fit-genis-paca-jean', title: 'Saten korse üst', price: 1390, image: '/images/latest/latest-09.jpg', tag: 'Night Out' },
  { id: 106, slug: 'd80-barrel-fit-jean-1', title: 'Drape detaylı bluz', price: 1290, image: '/images/latest/latest-06.jpg', tag: 'Night Out' }
]

function formatPrice(val: number): string {
  return val.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'
}
</script>

<template>
  <Teleport to="body">
    <div v-if="isOpen" class="minicart-backdrop" @click="emit('close')">
      <aside class="minicart-drawer" @click.stop>
        <div class="minicart-close-row">
          <button type="button" class="close-btn" aria-label="Kapat" @click="emit('close')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <line x1="4" y1="4" x2="20" y2="20" />
              <line x1="20" y1="4" x2="4" y2="20" />
            </svg>
          </button>
        </div>

        <div class="added-row">
          <div class="added-info">
            <img :src="addedImage" :alt="addedTitle" class="added-thumb" />
            <span class="added-text">SEPETE EKLENDİ</span>
          </div>

          <NuxtLink to="/cart" class="view-cart-btn" @click="emit('close')">
            SEPETİ GÖRÜNTÜLE
          </NuxtLink>
        </div>

        <div class="suggestions-block">
          <h3 class="suggestions-title">İLGİNİ ÇEKEBİLİR</h3>
          <div class="suggestions-grid">
            <NuxtLink
              v-for="item in suggestedItems"
              :key="item.id"
              :to="`/product/${item.slug}`"
              class="suggestion-card"
              @click="emit('close')"
            >
              <div class="suggestion-img-wrap">
                <img :src="item.image" :alt="item.title" class="suggestion-img" />
              </div>
              <p class="suggestion-name">{{ item.title }}</p>
              <p class="suggestion-price">{{ formatPrice(item.price) }}</p>
              <p class="suggestion-tag">{{ item.tag }}</p>
            </NuxtLink>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.minicart-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  z-index: 400;
  display: flex;
  justify-content: flex-end;
}

.minicart-drawer {
  width: 440px;
  max-width: 96vw;
  max-height: 92vh;
  margin: 18px 18px 0 0;
  background: #ffffff;
  color: #111111;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.22);
  padding: 20px 24px 28px;
  overflow-y: auto;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.minicart-close-row {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 16px;
}

.close-btn {
  border: none;
  background: transparent;
  color: #111111;
  cursor: pointer;
  padding: 4px;
}

.added-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 22px;
  border-bottom: 1px solid #ececec;
  margin-bottom: 22px;
}

.added-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.added-thumb {
  width: 34px;
  height: 44px;
  object-fit: cover;
  background: #f4f4f4;
}

.added-text {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.view-cart-btn {
  background: #000000;
  color: #ffffff;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 12px 18px;
  border-radius: 999px;
  white-space: nowrap;
}

.view-cart-btn:hover {
  background: #222222;
}

.suggestions-title {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 16px;
}

.suggestions-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px 10px;
}

.suggestion-card {
  text-decoration: none;
  color: #111111;
}

.suggestion-img-wrap {
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #f5f5f5;
  overflow: hidden;
  margin-bottom: 8px;
}

.suggestion-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.suggestion-name {
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
}

.suggestion-price {
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 2px;
}

.suggestion-tag {
  font-size: 10px;
  color: #777777;
}
</style>