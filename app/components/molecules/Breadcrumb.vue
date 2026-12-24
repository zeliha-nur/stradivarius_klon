<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav aria-label="Sayfa konumu" class="flex items-center flex-wrap gap-2 text-xs text-neutral-500">
    <template v-for="(item, index) in items" :key="`${item.label}-${index}`">
      <NuxtLink v-if="item.to && index < items.length - 1" :to="item.to" class="hover:text-black transition-colors">
        {{ item.label }}
      </NuxtLink>
      <span v-else class="text-black font-medium">{{ item.label }}</span>
      <span v-if="index < items.length - 1" aria-hidden="true">/</span>
    </template>
  </nav>
</template>