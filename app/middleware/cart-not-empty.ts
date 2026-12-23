export default defineNuxtRouteMiddleware(() => {
  const { cart } = useUserData()
  const cartStore = useCartStore()

  if (import.meta.client) {
    const hasItems =
      (cart.value && cart.value.length > 0) ||
      (cartStore.items && cartStore.items.length > 0)

    if (!hasItems) {
      return navigateTo('/cart')
    }
  }
})