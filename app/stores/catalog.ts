import { defineStore } from 'pinia'

export const useCatalogStore = defineStore('catalog', () => {
  const searchQuery = ref('')
  const selectedCategory = ref<string | null>(null)
  const sortBy = ref<'newest' | 'price-asc' | 'price-desc'>('newest')

  function setSearchQuery(q: string) {
    searchQuery.value = q
  }

  function setCategory(slug: string | null) {
    selectedCategory.value = slug
  }

  function setSortBy(sort: 'newest' | 'price-asc' | 'price-desc') {
    sortBy.value = sort
  }

  function resetFilters() {
    searchQuery.value = ''
    selectedCategory.value = null
    sortBy.value = 'newest'
  }

  return { searchQuery, selectedCategory, sortBy, setSearchQuery, setCategory, setSortBy, resetFilters }
})