<script setup lang="ts">
interface Props {
  price: number
  oldPrice?: number
}

const props = defineProps<Props>()

function formatPrice(value: number): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' TL'
}

const formattedPrice = computed(() => formatPrice(props.price))
const formattedOldPrice = computed(() =>
  props.oldPrice ? formatPrice(props.oldPrice) : null
)
</script>

<template>
  <div class="base-price">
    <span v-if="formattedOldPrice" class="old-price">{{ formattedOldPrice }}</span>
    <span class="current-price" :class="{ 'is-discount': !!formattedOldPrice }">
      {{ formattedPrice }}
    </span>
  </div>
</template>

<style scoped>
.base-price {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
  font-size: 12px;
}

.old-price {
  color: #888888;
  text-decoration: line-through;
}

.current-price {
  font-weight: 600;
  color: #111111;
}

.current-price.is-discount {
  color: #e60023;
}
</style>