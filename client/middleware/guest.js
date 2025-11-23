export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuthStore()
    
    if (process.client) {
      auth.initializeAuth()
    }
  
    if (to.meta.middleware === 'guest' && auth.isAuthenticated) {
      return navigateTo('/')
    }
  })