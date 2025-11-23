<template>
    <div class="min-h-screen bg-gray-50">
      <!-- Hero Section -->
      <section class="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6">
            StationeryPro
          </h1>
          <p class="text-xl md:text-2xl mb-8 opacity-90">
            Premium office supplies for professionals
          </p>
          <button 
            @click="scrollToProducts"
            class="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 inline-block transform hover:scale-105"
          >
            Shop Now
          </button>
        </div>
      </section>
  
      <!-- Products Section -->
      <section id="products" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p class="text-gray-600 text-lg">
            Discover our premium stationery collection
          </p>
        </div>
  
        <!-- Cart Summary -->
        <div v-if="cartItems.length > 0" class="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <span class="text-blue-800 font-semibold">{{ cartItems.length }} items in cart • Total: ${{ cartTotal.toFixed(2) }}</span>
            </div>
            <NuxtLink to="/cart" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              View Cart
            </NuxtLink>
          </div>
        </div>
  
        <!-- Loading State -->
        <div v-if="loading" class="text-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p class="text-gray-600">Loading products from backend...</p>
        </div>
  
        <!-- Error State -->
        <div v-else-if="error" class="text-center py-12">
          <div class="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 class="text-red-800 font-bold text-lg mb-2">Connection Issue</h3>
            <p class="text-red-700 mb-4">{{ error }}</p>
            
            <div class="bg-red-100 p-4 rounded mb-4 text-left">
              <h4 class="font-semibold text-red-800 mb-2">Quick Fix:</h4>
              <ol class="list-decimal list-inside text-red-700 text-sm space-y-1">
                <li>Make sure backend is running on port 3001</li>
                <li>Test these URLs in your browser:</li>
                <ul class="list-disc list-inside ml-4">
                  <li><a href="http://localhost:3001/api/products" target="_blank" class="underline">http://localhost:3001/api/products</a></li>
                  <li><a href="http://127.0.0.1:3001/api/products" target="_blank" class="underline">http://127.0.0.1:3001/api/products</a></li>
                </ul>
                <li>Check browser console (F12) for errors</li>
              </ol>
            </div>
  
            <button @click="loadProducts" class="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 font-semibold">
              Retry Loading Products
            </button>
          </div>
        </div>
  
        <!-- Products Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="product in products" 
            :key="product.id"
            class="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <!-- Product Image -->
            <div class="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 relative">
              <img 
                :src="product.thumbnail" 
                :alt="product.title"
                class="h-40 w-40 object-contain"
                @error="handleImageError"
              >
              <!-- Discount Badge -->
              <div v-if="product.discountPercentage > 0" class="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                {{ product.discountPercentage }}% OFF
              </div>
              <!-- Rating Badge -->
              <div class="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center">
                <span>{{ product.rating }}</span>
                <svg class="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            
            <!-- Product Info -->
            <div class="p-6">
              <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{{ product.title }}</h3>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">{{ product.description }}</p>
              
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center space-x-2">
                  <span class="text-2xl font-bold text-blue-600">${{ product.price }}</span>
                  <span v-if="product.discountPercentage > 0" class="text-sm text-gray-500 line-through">
                    ${{ (product.price / (1 - product.discountPercentage/100)).toFixed(2) }}
                  </span>
                </div>
                <span class="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {{ product.stock }} in stock
                </span>
              </div>
              
              <div class="flex space-x-2">
                <button 
                  @click="addToCart(product)"
                  :disabled="product.stock === 0"
                  :class="[
                    'flex-1 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2',
                    product.stock === 0 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'hover:bg-blue-700 hover:shadow-lg transform hover:scale-105'
                  ]"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  <span>{{ product.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}</span>
                </button>
                
                <button 
                  @click="viewProductDetails(product)"
                  class="bg-gray-100 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Empty State -->
        <div v-if="!loading && !error && products.length === 0" class="text-center py-12">
          <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-md mx-auto">
            <svg class="w-16 h-16 text-yellow-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
            <p class="text-yellow-800 font-semibold text-lg mb-2">No Products Available</p>
            <p class="text-yellow-600 text-sm mb-4">Check back later for new arrivals</p>
            <button @click="loadProducts" class="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
              Refresh Products
            </button>
          </div>
        </div>
      </section>
  
      <!-- Toast Notification -->
      <div v-if="showToast" class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 z-50">
        <div class="flex items-center space-x-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span>{{ toastMessage }}</span>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        products: [],
        cartItems: [],
        loading: false,
        error: '',
        backendStatus: 'Not tested',
        showToast: false,
        toastMessage: ''
      }
    },
    computed: {
      cartTotal() {
        return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      },
      cartItemCount() {
        return this.cartItems.reduce((sum, item) => sum + item.quantity, 0)
      }
    },
    mounted() {
      console.log('🏠 Home page mounted')
      this.loadCart()
      this.loadProducts()
    },
    methods: {
      async loadProducts() {
        this.loading = true
        this.error = ''
        
        try {
          console.log('🔄 Loading products...')
          
          const urls = [
            'http://localhost:3001/api/products',
            'http://127.0.0.1:3001/api/products'
          ]
          
          let success = false
          for (const url of urls) {
            try {
              const response = await fetch(url)
              if (response.ok) {
                const data = await response.json()
                this.products = Array.isArray(data) ? data : data.products || []
                this.backendStatus = `Connected - ${this.products.length} products loaded`
                this.error = ''
                success = true
                console.log(`✅ Products loaded from ${url}:`, this.products.length)
                break
              }
            } catch (err) {
              console.log(`Failed to load from ${url}:`, err.message)
            }
          }
          
          if (!success) {
            throw new Error('Could not connect to any backend URL')
          }
          
        } catch (err) {
          console.error('❌ Error loading products:', err)
          this.error = err.message
          this.backendStatus = 'Connection failed'
        } finally {
          this.loading = false
        }
      },
  
      loadCart() {
        const saved = localStorage.getItem('cart')
        if (saved) {
          try {
            this.cartItems = JSON.parse(saved)
            console.log('🛒 Cart loaded:', this.cartItems.length, 'items')
          } catch (err) {
            console.error('Error loading cart:', err)
            this.cartItems = []
          }
        } else {
          this.cartItems = []
        }
      },
  
      saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cartItems))
      },
  
      addToCart(product) {
        if (product.stock === 0) {
          this.showToastMessage('Product is out of stock!', 'error')
          return
        }
  
        const existingItem = this.cartItems.find(item => item.id === product.id)
        
        if (existingItem) {
          // Check if we exceed stock
          if (existingItem.quantity >= product.stock) {
            this.showToastMessage(`Only ${product.stock} items available in stock!`, 'error')
            return
          }
          existingItem.quantity += 1
        } else {
          this.cartItems.push({
            id: product.id,
            name: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1,
            stock: product.stock
          })
        }
        
        this.saveCart()
        this.showToastMessage(`Added ${product.title} to cart!`, 'success')
        
        // Update product stock display (local only)
        const productIndex = this.products.findIndex(p => p.id === product.id)
        if (productIndex !== -1) {
          this.products[productIndex].stock -= 1
        }
      },
  
      showToastMessage(message, type = 'success') {
        this.toastMessage = message
        this.showToast = true
        
        setTimeout(() => {
          this.showToast = false
        }, 3000)
      },
  
      viewProductDetails(product) {
        // For now, show an alert with product details
        const details = `
  Product: ${product.title}
  Price: $${product.price}
  Rating: ${product.rating}/5
  Stock: ${product.stock}
  Category: ${product.category}
  Brand: ${product.brand}
        `.trim()
        
        alert(details)
      },
  
      handleImageError(event) {
        console.log('Image failed to load, using fallback')
        event.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik04MCA2MEgxMjBNODAgMTAwSDE0ME04MCAxNDBIMTIwIiBzdHJva2U9IiA5Q0E0RkYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIyMCIgZmlsbD0iIzlDQTRGRiIvPgo8L3N2Zz4K'
      },
  
      scrollToProducts() {
        const element = document.getElementById('products')
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      },
  
      async testBackend() {
        console.log('🔍 Testing backend connection...')
        
        const testUrls = [
          'http://localhost:3001/api/health',
          'http://127.0.0.1:3001/api/health'
        ]
        
        for (const url of testUrls) {
          try {
            console.log(`Testing: ${url}`)
            const response = await fetch(url)
            if (response.ok) {
              const data = await response.json()
              this.backendStatus = `Connected - ${data.products} products available`
              console.log(`✅ Backend connected: ${url}`)
              this.error = ''
              return true
            }
          } catch (err) {
            console.log(`❌ Failed to connect to ${url}:`, err.message)
          }
        }
        
        this.backendStatus = 'Cannot connect to backend'
        this.error = 'Cannot connect to backend server. Make sure it is running on port 3001.'
        return false
      }
    }
  }
  </script>
  
  <style scoped>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* Toast animation */
  .fixed {
    animation: slideIn 0.3s ease-out;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  </style>