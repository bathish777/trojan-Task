<template>
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
  
        <div v-if="cartItems.length === 0" class="text-center py-16">
          <div class="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <p class="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <NuxtLink to="/" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-block">
            Continue Shopping
          </NuxtLink>
        </div>
  
        <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div 
                v-for="item in cartItems" 
                :key="item.id"
                class="flex items-center p-6 border-b border-gray-200 last:border-b-0"
              >
                <div class="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <img :src="item.thumbnail" :alt="item.name" class="w-16 h-16 object-cover rounded">
                </div>
                
                <div class="ml-6 flex-grow">
                  <h3 class="font-semibold text-gray-900 text-lg">{{ item.name }}</h3>
                  <p class="text-gray-600 text-sm mt-1">${{ item.price }} each</p>
                </div>
                
                <div class="flex items-center space-x-6">
                  <div class="flex items-center space-x-3">
                    <button 
                      @click="updateQuantity(item.id, item.quantity - 1)"
                      class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                      </svg>
                    </button>
                    <span class="w-12 text-center text-lg font-semibold text-gray-900">{{ item.quantity }}</span>
                    <button 
                      @click="updateQuantity(item.id, item.quantity + 1)"
                      class="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                    >
                      <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                      </svg>
                    </button>
                  </div>
                  
                  <div class="text-right min-w-20">
                    <p class="text-lg font-semibold text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
                  </div>
                  
                  <button 
                    @click="removeItem(item.id)"
                    class="text-red-600 hover:text-red-800 transition-colors p-2"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
  
          <div class="lg:col-span-1">
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h3 class="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div class="space-y-3 mb-6">
                <div class="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${{ total.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>$0.00</span>
                </div>
                <div class="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${{ (total * 0.1).toFixed(2) }}</span>
                </div>
                <div class="border-t pt-3 flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total</span>
                  <span>${{ (total * 1.1).toFixed(2) }}</span>
                </div>
              </div>
              
              <NuxtLink 
                to="/checkout" 
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-center block"
              >
                Proceed to Checkout
              </NuxtLink>
              
              <NuxtLink 
                to="/" 
                class="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors text-center block mt-3"
              >
                Continue Shopping
              </NuxtLink>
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
        cartItems: []
      }
    },
    computed: {
      total() {
        return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      }
    },
    mounted() {
      this.loadCart()
    },
    methods: {
      loadCart() {
        const saved = localStorage.getItem('cart')
        if (saved) {
          this.cartItems = JSON.parse(saved)
        }
      },
      saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cartItems))
      },
      updateQuantity(productId, quantity) {
        const item = this.cartItems.find(item => item.id === productId)
        if (item) {
          if (quantity <= 0) {
            this.removeItem(productId)
          } else {
            item.quantity = quantity
            this.saveCart()
          }
        }
      },
      removeItem(productId) {
        this.cartItems = this.cartItems.filter(item => item.id !== productId)
        this.saveCart()
      }
    }
  }
  </script>