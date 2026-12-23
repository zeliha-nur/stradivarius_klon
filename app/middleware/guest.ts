export default defineNuxtRouteMiddleware(() => {
  const { user, authReady } = useAuth()

  if (import.meta.client && !authReady.value) return

  if (user.value) {
    return navigateTo('/account')
  }
})