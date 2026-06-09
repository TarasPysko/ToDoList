export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const { isAuthenticated, hydrateFromStorage } = useAuth()
  hydrateFromStorage()

  if (isAuthenticated.value) {
    return navigateTo('/dashboard')
  }
})
