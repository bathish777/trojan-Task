// Simple auth store without complex logic
export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const sessionToken = ref(null)
    const isAuthenticated = computed(() => !!sessionToken.value)
  
    // Simple login function
    const login = async (mobile, otp) => {
      try {
        const response = await $fetch('http://localhost:3001/api/auth/verify-otp', {
          method: 'POST',
          body: JSON.stringify({ mobile, otp }),
          headers: {
            'Content-Type': 'application/json'
          }
        })
        
        if (response.success) {
          user.value = response.user
          sessionToken.value = response.sessionToken
          localStorage.setItem('sessionToken', response.sessionToken)
          return true
        }
        return false
      } catch (error) {
        console.error('Login error:', error)
        return false
      }
    }
  
    const sendOtp = async (mobile) => {
      try {
        const response = await $fetch('http://localhost:3001/api/auth/send-otp', {
          method: 'POST',
          body: JSON.stringify({ mobile }),
          headers: {
            'Content-Type': 'application/json'
          }
        })
        return response.success
      } catch (error) {
        console.error('Send OTP error:', error)
        return false
      }
    }
  
    const logout = () => {
      user.value = null
      sessionToken.value = null
      localStorage.removeItem('sessionToken')
    }
  
    const initializeAuth = () => {
      if (process.client) {
        const token = localStorage.getItem('sessionToken')
        if (token) {
          sessionToken.value = token
        }
      }
    }
  
    return {
      user,
      sessionToken,
      isAuthenticated,
      login,
      sendOtp,
      logout,
      initializeAuth
    }
  })