<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900">My Orders</h1>
        <p class="text-gray-600 mt-2">Track your recent purchases</p>
      </div>

      <div v-if="loading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <div v-else-if="orders.length === 0" class="text-center py-16">
        <div class="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
        </div>
        <p class="text-gray-500 text-lg mb-4">You haven't placed any orders yet</p>
        <NuxtLink to="/" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors inline-block">
          Start Shopping
        </NuxtLink>
      </div>

      <div v-else class="space-y-6">
        <div 
          v-for="order in orders" 
          :key="order.id"
          class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
          <div class="p-6 border-b border-gray-200">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 class="text-lg font-semibold text-gray-900">Order #{{ order.id }}</h3>
                <p class="text-gray-600 text-sm mt-1">
                  Placed on {{ new Date(order.createdAt).toLocaleDateString() }}
                </p>
              </div>
              <div class="mt-2 sm:mt-0">
                <span :class="[
                  'px-3 py-1 rounded-full text-sm font-medium',
                  statusColors[order.status]
                ]">
                  {{ order.status.replace('_', ' ').toUpperCase() }}
                </span>
              </div>
            </div>
          </div>

          <div class="p-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 class="font-medium text-gray-900 mb-3">Items</h4>
                <div class="space-y-2">
                  <div 
                    v-for="item in order.items" 
                    :key="item.id"
                    class="flex items-center justify-between text-sm"
                  >
                    <span class="text-gray-600">{{ item.name }} × {{ item.quantity }}</span>
                    <span class="font-medium text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 class="font-medium text-gray-900 mb-3">Delivery Address</h4>
                <div class="text-sm text-gray-600 space-y-1">
                  <p>{{ order.deliveryAddress.street }}</p>
                  <p>{{ order.deliveryAddress.city }}, {{ order.deliveryAddress.state }} {{ order.deliveryAddress.zipCode }}</p>
                  <p>{{ order.deliveryAddress.country }}</p>
                </div>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-gray-200 flex justify-between items-center">
              <div class="text-sm text-gray-600">
                Total Amount: <span class="font-semibold text-gray-900 text-lg">${{ order.total.toFixed(2) }}</span>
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
      orders: [],
      loading: true,
      statusColors: {
        placed: 'bg-yellow-100 text-yellow-800',
        confirmed: 'bg-blue-100 text-blue-800',
        out_for_delivery: 'bg-purple-100 text-purple-800',
        delivered: 'bg-green-100 text-green-800'
      }
    }
  },
  async mounted() {
    await this.loadOrders()
  },
  methods: {
    async loadOrders() {
      try {
        const sessionToken = localStorage.getItem('sessionToken')
        
        if (!sessionToken) {
          this.$router.push('/login')
          return
        }

        const response = await fetch('http://localhost:3001/api/orders', {
          headers: {
            'Authorization': `Bearer ${sessionToken}`
          }
        })

        if (response.ok) {
          this.orders = await response.json()
        } else {
          console.error('Failed to load orders')
        }
      } catch (error) {
        console.error('Error loading orders:', error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>