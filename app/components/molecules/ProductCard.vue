<script setup lang="ts">
export interface CatalogProduct {
  id: number
  slug: string
  title: string
  price: number
  oldPrice?: number
  image: string
  category: string
  badge?: string
  colors?: string[]
}

interface Props {
  product: CatalogProduct
  isFavorite?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false
})

const emit = defineEmits<{
  toggleFavorite: [id: number]
}>()

const { isFavorite: isDbFavorite, toggleFavorite: toggleDbFavorite } = useUserData()

const activeFavorite = computed(() =>
  props.isFavorite || isDbFavorite(props.product.id)
)

function handleToggleFavorite() {
  toggleDbFavorite(props.product.id)
  emit('toggleFavorite', props.product.id)
}
</script>

<template>
  <article class="product-card">
    <NuxtLink :to="`/product/${product.slug}`" class="product-link">
      <div class="image-wrap">
        <img :src="product.image" :alt="product.title" class="product-img" loading="lazy" />

        <div v-if="product.badge" class="badge-pos">
          <AtomsBaseBadge
            :label="product.badge"
            :variant="product.oldPrice ? 'red' : 'dark'"
          />
        </div>

        <button
          type="button"
          class="fav-btn"
          :class="{ 'is-active': activeFavorite }"
          aria-label="Favorilere ekle"
          @click.prevent="handleToggleFavorite"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            :fill="activeFavorite ? '#111111' : 'none'"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
        </button>
      </div>

      <div class="info-wrap">
        <h3 class="product-title">{{ product.title }}</h3>
        <AtomsBasePrice :price="product.price" :old-price="product.oldPrice" />
      </div>
    </NuxtLink>
  </article>
</template>

<style scoped>
.product-card {
  width: 100%;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.product-link {
  display: block;
  text-decoration: none;
  color: #111111;
}

.image-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  background: #f4f4f4;
  overflow: hidden;
  margin-bottom: 10px;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.product-card:hover .product-img {
  transform: scale(1.03);
}

.badge-pos {
  position: absolute;
  top: 10px;
  left: 10px;
}

.fav-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.info-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.product-title {
  font-size: 12px;
  font-weight: 500;
  color: #111111;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>