<script setup lang="ts">
interface Props {
  value: number
  max?: number
}

withDefaults(defineProps<Props>(), {
  max: 5
})
</script>

<template>
  <div class="inline-flex items-center gap-0.5 text-sm" :aria-label="`${value} / ${max} yıldız`">
    <span
      v-for="star in max"
      :key="star"
      :class="star <= Math.round(value) ? 'text-black' : 'text-neutral-300'"
    >
      ★
    </span>
  </div>
</template>