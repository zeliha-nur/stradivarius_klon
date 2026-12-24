<script setup lang="ts">
const uiStore = useUiStore()
const cartStore = useCartStore()
const catalogStore = useCatalogStore()
const router = useRouter()

function handleSearch(query: string) {
  catalogStore.setSearchQuery(query)
  router.push({ path: '/arama', query: { q: query } })
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-white border-b border-neutral-200">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <BaseButton variant="ghost" size="sm" class="md:hidden" @click="uiStore.toggleMobileMenu()">
          ☰
        </BaseButton>
        <NuxtLink to="/" class="text-lg font-bold tracking-[0.2em] uppercase text-black">
          STRADIVARIUS
        </NuxtLink>
      </div>

      <div class="hidden md:block flex-1 max-w-md">
        <SearchBar
          :model-value="catalogStore.searchQuery"
          @update:model-value="catalogStore.setSearchQuery($event)"
          @search="handleSearch"
        />
      </div>

      <div class="flex items-center gap-2">
        <NuxtLink to="/hesabim" class="text-xs uppercase tracking-wider px-2 py-1 hover:underline">
          Hesabım
        </NuxtLink>
        <BaseButton variant="outline" size="sm" @click="uiStore.openMiniCart()">
          Sepet ({{ cartStore.items.length }})
        </BaseButton>
      </div>
    </div>
  </header>
</template>