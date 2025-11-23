<template>
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
  
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Delivery Address Form -->
          <div class="space-y-6">
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h3>
              
              <form @submit.prevent="placeOrder" class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                  <input 
                    v-model="address.street" 
                    required 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="123 Main Street"
                  >
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input 
                      v-model="address.city" 
                      required 
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="New York"
                    >
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <input 
                      v-model="address.state" 
                      required 
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="NY"
                    >
                  </div>
                </div>
  
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                    <input 
                      v-model="address.zipCode" 
                      required 
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="10001"
                    >
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Country</label>
                    <input 
                      v-model="address.country" 
                      required 
                      class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="United States"
                    >
                  </div>
                </div>
  
                <button 
                  type="submit" 
                  :disabled="loading"
                  class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ loading ? 'Placing Order...' : 'Place Order' }}
                </button>
  
                <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p class="text-red-700 text-sm text-center">{{ error }}</p>
                </div>
              </form>
            </div>
          </div>
  
          <!-- Order Summary -->
          <div>
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div class="space-y-4 mb-6">
                <div 
                  v-for="item in cartItems" 
                  :key="item.id"
                  class="flex items-center justify-between py-2"
                >
                  <div class="flex items-center space-x-3">
                    <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img :src="item.thumbnail" :alt="item.name" class="w-10 h-10 object-cover rounded">
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">{{ item.name }}</p>
                      <p class="text-gray-600 text-sm">Qty: {{ item.quantity }}</p>
                    </div>
                  </div>
                  <span class="font-semibold text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</span>
                </div>
              </div>
              
              <div class="border-t pt-4 space-y-2">
                <div class="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${{ total.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>$0.00</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${{ (total * 0.1).toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-lg font-semibold text-gray-900 border-t pt-2">
                  <span>Total</span>
                  <span>${{ (total * 1.1).toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        cartItems: [],
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: ''
        },
        loading: false,
        error: ''
      }
    },
    computed: {
      total() {
        return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      }
    },
    mounted() {
      this.loadCart()
      if (this.cartItems.length === 0) {
        this.$router.push('/cart')
      }
    },
    methods: {
      loadCart() {
        const saved = localStorage.getItem('cart')
        if (saved) {
          this.cartItems = JSON.parse(saved)
        }
      },
      async placeOrder() {
        this.loading = true
        this.error = ''
  
        try {
          const sessionToken = localStorage.getItem('sessionToken')
          
          if (!sessionToken) {
            this.$router.push('/login')
            return
          }
  
          const response = await fetch('http://localhost:3001/api/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${sessionToken}`
            },
            body: JSON.stringify({
              items: this.cartItems,
              total: this.total,
              deliveryAddress: this.address
            })
          })
  
          const data = await response.json()
  
          if (data.success) {
            // Clear cart
            localStorage.removeItem('cart')
            // Redirect to orders page
            this.$router.push('/orders')
          } else {
            this.error = data.error || 'Failed to place order'
          }
        } catch (err) {
          this.error = 'Failed to place order. Please try again.'
        } finally {
          this.loading = false
        }
      }
    }
  }
  </script>