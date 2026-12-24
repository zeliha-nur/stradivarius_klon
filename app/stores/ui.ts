import { defineStore } from 'pinia'

export interface ToastItem {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterDrawerOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const toasts = ref<ToastItem[]>([])

  function openMiniCart() { isMiniCartOpen.value = true }
  function closeMiniCart() { isMiniCartOpen.value = false }
  function toggleMobileMenu() { isMobileMenuOpen.value = !isMobileMenuOpen.value }
  function toggleFilterDrawer() { isFilterDrawerOpen.value = !isFilterDrawerOpen.value }
  function openAuthModal() { isAuthModalOpen.value = true }
  function closeAuthModal() { isAuthModalOpen.value = false }

  function addToast(message: string, type: ToastItem['type'] = 'info') {
    const id = Date.now()
    toasts.value.push({ id, message, type })
    setTimeout(() => removeToast(id), 3000)
  }

  function removeToast(id: number) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  return {
    isMiniCartOpen, isMobileMenuOpen, isFilterDrawerOpen, isAuthModalOpen, toasts,
    openMiniCart, closeMiniCart, toggleMobileMenu, toggleFilterDrawer, openAuthModal, closeAuthModal,
    addToast, removeToast
  }
})