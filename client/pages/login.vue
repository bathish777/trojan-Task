<template>
    <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full space-y-8">
        <div>
          <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Login to StationeryPro
          </h2>
          <p class="mt-2 text-center text-sm text-gray-600">
            Enter your mobile number to receive OTP
          </p>
        </div>
        
        <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
          <div>
            <label for="mobile" class="block text-sm font-medium text-gray-700">
              Mobile Number
            </label>
            <input
              id="mobile"
              v-model="mobile"
              type="tel"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="+1234567890"
            >
          </div>
  
          <div v-if="showOtp">
            <label for="otp" class="block text-sm font-medium text-gray-700">
              OTP (Use: 123456)
            </label>
            <input
              id="otp"
              v-model="otp"
              type="text"
              required
              class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter OTP"
            >
          </div>
  
          <div>
            <button
              type="submit"
              :disabled="loading"
              class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {{ loading ? 'Processing...' : (showOtp ? 'Verify OTP' : 'Send OTP') }}
            </button>
          </div>
  
          <div v-if="error" class="text-red-600 text-sm text-center">
            {{ error }}
          </div>
        </form>
  
        <div class="text-center">
          <NuxtLink to="/" class="text-blue-600 hover:text-blue-500 text-sm">
            ← Back to Store
          </NuxtLink>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        mobile: '',
        otp: '',
        showOtp: false,
        loading: false,
        error: ''
      }
    },
    methods: {
      async handleSubmit() {
        this.loading = true
        this.error = ''
  
        try {
          if (!this.showOtp) {
            // Send OTP
            const response = await fetch('http://localhost:3001/api/auth/send-otp', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ mobile: this.mobile })
            })
  
            if (response.ok) {
              this.showOtp = true
            } else {
              this.error = 'Failed to send OTP'
            }
          } else {
            // Verify OTP
            const response = await fetch('http://localhost:3001/api/auth/verify-otp', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ 
                mobile: this.mobile, 
                otp: this.otp 
              })
            })
  
            const data = await response.json()
  
            if (data.success) {
              // Store user data in localStorage
              localStorage.setItem('user', JSON.stringify(data.user))
              localStorage.setItem('sessionToken', data.sessionToken)
              
              // Redirect to home
              this.$router.push('/')
            } else {
              this.error = data.error || 'Invalid OTP'
            }
          }
        } catch (err) {
          this.error = 'An error occurred. Please try again.'
        } finally {
          this.loading = false
        }
      }
    }
  }
  </script>