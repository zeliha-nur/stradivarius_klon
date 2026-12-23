export default defineNuxtRouteMiddleware(() => {
  const { cart } = useUserData()

  if (import.meta.client && cart.value.length === 0) {
    return navigateTo('/cart')
  }
})