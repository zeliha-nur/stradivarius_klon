<script setup lang="ts">
const catalogStore = useCatalogStore()

const sortOptions = [
  { label: 'En Yeniler', value: 'newest' },
  { label: 'Fiyat: Düşükten Yükseğe', value: 'price-asc' },
  { label: 'Fiyat: Yüksekten Düşüğe', value: 'price-desc' }
]
</script>

<template>
  <aside class="w-full md:w-64 shrink-0 space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-xs font-semibold uppercase tracking-wider">Filtreler</h2>
      <BaseButton variant="ghost" size="sm" @click="catalogStore.resetFilters()">
        Temizle
      </BaseButton>
    </div>

    <FilterGroup title="Sıralama">
      <BaseSelect
        :model-value="catalogStore.sortBy"
        :options="sortOptions"
        @update:model-value="catalogStore.setSortBy($event as 'newest' | 'price-asc' | 'price-desc')"
      />
    </FilterGroup>

    <slot />
  </aside>
</template>