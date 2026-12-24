<script setup lang="ts">
interface ProductGridItem {
  id: number
  title: string
  price: number
  image: string
  category?: string
}

interface Props {
  products: ProductGridItem[]
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false
})
</script>

<template>
  <div v-if="loading" class="flex justify-center py-12">
    <BaseSpinner size="lg" />
  </div>
  <EmptyState
    v-else-if="products.length === 0"
    title="Ürün bulunamadı"
    description="Seçtiğiniz filtrelere uygun ürün bulunmuyor."
  />
  <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
    <slot name="item" v-for="product in products" :key="product.id" :product="product">
      <div class="border border-neutral-200 p-2">
        <BaseImage :src="product.image" :alt="product.title" />
        <h3 class="text-xs font-medium mt-2 truncate">{{ product.title }}</h3>
        <BasePrice :price="product.price" class="mt-1" />
      </div>
    </slot>
  </div>
</template>