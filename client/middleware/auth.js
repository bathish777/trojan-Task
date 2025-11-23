export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()
    
    if (process.client) {
      auth.initializeAuth()
    }
  
    if (to.meta.middleware === 'auth' && !auth.isAuthenticated) {
      return navigateTo('/login')
    }
  })