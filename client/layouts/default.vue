<template>
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <NuxtLink to="/" class="flex items-center space-x-2">
                <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span class="text-white font-bold text-sm">SP</span>
                </div>
                <span class="text-xl font-bold text-gray-900">StationeryPro</span>
              </NuxtLink>
            </div>
            
            <nav class="flex items-center space-x-6">
              <NuxtLink 
                to="/" 
                class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Home
              </NuxtLink>
              <NuxtLink 
                to="/cart" 
                class="text-gray-700 hover:text-blue-600 font-medium transition-colors relative"
              >
                Cart
                <span 
                  v-if="cart.itemCount > 0"
                  class="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {{ cart.itemCount }}
                </span>
              </NuxtLink>
              <NuxtLink 
                v-if="auth.isAuthenticated" 
                to="/orders" 
                class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                My Orders
              </NuxtLink>
              <NuxtLink 
                to="/admin" 
                class="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Admin
              </NuxtLink>
              
              <div v-if="auth.isAuthenticated" class="flex items-center space-x-4">
                <span class="text-sm text-gray-600">Welcome, {{ auth.user.name }}</span>
                <button 
                  @click="handleLogout" 
                  class="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Logout
                </button>
              </div>
              <NuxtLink 
                v-else 
                to="/login" 
                class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
              >
                Login
              </NuxtLink>
            </nav>
          </div>
        </div>
      </header>
  
      <main>
        <slot />
      </main>
  
      <footer class="bg-gray-800 text-white mt-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div class="text-center">
            <p>&copy; 2024 StationeryPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  </template>
  
  <script setup>
  const auth = useAuthStore()
  const cart = useCartStore()
  
  const handleLogout = async () => {
    await auth.logout()
    await navigateTo('/')
  }
  </script>
  
  <style>
  .router-link-active {
    @apply text-blue-600;
  }
  </style>