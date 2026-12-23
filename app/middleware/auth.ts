export default defineNuxtRouteMiddleware(() => {
  const { user, authReady } = useAuth()

  // İstemci tarafında auth durumu henüz yüklenmediyse bekle
  if (import.meta.client && !authReady.value) return

  if (!user.value) {
    return navigateTo('/login')
  }
})