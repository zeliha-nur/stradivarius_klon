import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', () => {
  const itemIds = ref<number[]>([])

  const count = computed(() => itemIds.value.length)

  function isFavorite(id: number): boolean {
    return itemIds.value.includes(id)
  }

  function toggleFavorite(id: number) {
    if (isFavorite(id)) {
      itemIds.value = itemIds.value.filter(itemId => itemId !== id)
    } else {
      itemIds.value.push(id)
    }
  }

  function setFavorites(ids: number[]) {
    itemIds.value = [...new Set(ids)]
  }

  return { itemIds, count, isFavorite, toggleFavorite, setFavorites }
})