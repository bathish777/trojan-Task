<template>
    <div class="min-h-screen bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p class="text-gray-600 mt-2">Manage orders and track fulfillment</p>
        </div>
  
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="p-3 bg-blue-100 rounded-lg">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Total Orders</p>
                <p class="text-2xl font-bold text-gray-900">{{ orders.length }}</p>
              </div>
            </div>
          </div>
  
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="p-3 bg-yellow-100 rounded-lg">
                <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Pending</p>
                <p class="text-2xl font-bold text-gray-900">{{ statusCounts.placed }}</p>
              </div>
            </div>
          </div>
  
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="p-3 bg-blue-100 rounded-lg">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Confirmed</p>
                <p class="text-2xl font-bold text-gray-900">{{ statusCounts.confirmed }}</p>
              </div>
            </div>
          </div>
  
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
              <div class="p-3 bg-green-100 rounded-lg">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="text-sm font-medium text-gray-600">Delivered</p>
                <p class="text-2xl font-bold text-gray-900">{{ statusCounts.delivered }}</p>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Search and Filters -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div class="flex flex-col lg:flex-row gap-4">
            <!-- Search -->
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-2">Search Orders</label>
              <div class="relative">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search by order ID, customer, or items..."
                  class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                <svg class="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
            </div>
  
            <!-- Status Filter -->
            <div class="lg:w-64">
              <label class="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
              <select
                v-model="filterStatus"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Statuses</option>
                <option value="placed">Placed</option>
                <option value="confirmed">Confirmed</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
  
            <!-- Date Filter -->
            <div class="lg:w-48">
              <label class="block text-sm font-medium text-gray-700 mb-2">Sort by Date</label>
              <select
                v-model="sortBy"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>
  
        <!-- Orders Table -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <!-- Loading State -->
          <div v-if="loading" class="flex justify-center items-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span class="ml-3 text-gray-600">Loading orders...</span>
          </div>
  
          <!-- Orders Table -->
          <div v-else class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order Details
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Items
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr 
                  v-for="order in filteredOrders" 
                  :key="order.id"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div class="text-sm font-medium text-gray-900">#{{ order.id }}</div>
                      <div class="text-sm text-gray-500 mt-1">
                        <strong>Address:</strong> {{ order.deliveryAddress.street }}, {{ order.deliveryAddress.city }}
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm text-gray-900">{{ order.customerName || order.mobile }}</div>
                    <div class="text-sm text-gray-500">{{ order.mobile }}</div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="text-sm text-gray-900">
                      {{ order.items.length }} item(s)
                    </div>
                    <div class="text-xs text-gray-500 mt-1">
                      <div v-for="item in order.items.slice(0, 2)" :key="item.id" class="truncate">
                        • {{ item.name }} (x{{ item.quantity }})
                      </div>
                      <div v-if="order.items.length > 2" class="text-blue-600">
                        +{{ order.items.length - 2 }} more
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="text-sm font-semibold text-gray-900">${{ order.total.toFixed(2) }}</div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span :class="[
                      'px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full',
                      statusColors[order.status]
                    ]">
                      {{ order.status.replace('_', ' ').toUpperCase() }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(order.createdAt) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div class="flex flex-col space-y-2">
                      <select 
                        :value="order.status" 
                        @change="updateOrderStatus(order.id, $event.target.value)"
                        :class="[
                          'text-sm border rounded-lg px-3 py-1 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                          statusSelectColors[order.status]
                        ]"
                      >
                        <option value="placed">Placed</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                      </select>
                      <button 
                        @click="viewOrderDetails(order)"
                        class="text-blue-600 hover:text-blue-900 text-xs flex items-center space-x-1"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                        </svg>
                        <span>View Details</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
  
          <!-- Empty State -->
          <div v-if="!loading && filteredOrders.length === 0" class="text-center py-12">
            <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
            </svg>
            <p class="text-gray-500 text-lg mb-2">No orders found</p>
            <p class="text-gray-400 text-sm">Try adjusting your search or filters</p>
          </div>
        </div>
  
        <!-- Order Details Modal -->
        <div v-if="selectedOrder" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div class="bg-white rounded-xl shadow-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-200">
              <div class="flex justify-between items-center">
                <h3 class="text-lg font-semibold text-gray-900">Order Details - #{{ selectedOrder.id }}</h3>
                <button @click="selectedOrder = null" class="text-gray-400 hover:text-gray-600">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
  
            <div class="p-6 space-y-6">
              <!-- Customer Information -->
              <div>
                <h4 class="text-sm font-medium text-gray-900 mb-3">Customer Information</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm text-gray-600">Name</p>
                    <p class="text-sm font-medium">{{ selectedOrder.customerName || 'N/A' }}</p>
                  </div>
                  <div>
                    <p class="text-sm text-gray-600">Mobile</p>
                    <p class="text-sm font-medium">{{ selectedOrder.mobile }}</p>
                  </div>
                </div>
              </div>
  
              <!-- Delivery Address -->
              <div>
                <h4 class="text-sm font-medium text-gray-900 mb-3">Delivery Address</h4>
                <div class="bg-gray-50 rounded-lg p-4">
                  <p class="text-sm">{{ selectedOrder.deliveryAddress.street }}</p>
                  <p class="text-sm">{{ selectedOrder.deliveryAddress.city }}, {{ selectedOrder.deliveryAddress.state }} {{ selectedOrder.deliveryAddress.zipCode }}</p>
                  <p class="text-sm">{{ selectedOrder.deliveryAddress.country }}</p>
                </div>
              </div>
  
              <!-- Order Items -->
              <div>
                <h4 class="text-sm font-medium text-gray-900 mb-3">Order Items ({{ selectedOrder.items.length }})</h4>
                <div class="space-y-3">
                  <div 
                    v-for="item in selectedOrder.items" 
                    :key="item.id"
                    class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div class="flex items-center space-x-3">
                      <div class="w-12 h-12 bg-white rounded border flex items-center justify-center">
                        <img :src="item.image" :alt="item.name" class="w-10 h-10 object-contain">
                      </div>
                      <div>
                        <p class="text-sm font-medium text-gray-900">{{ item.name }}</p>
                        <p class="text-xs text-gray-500">Qty: {{ item.quantity }}</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <p class="text-sm font-medium text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
                      <p class="text-xs text-gray-500">${{ item.price }} each</p>
                    </div>
                  </div>
                </div>
              </div>
  
              <!-- Order Summary -->
              <div class="border-t pt-4">
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Subtotal</span>
                    <span class="font-medium">${{ selectedOrder.total.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-600">Tax (10%)</span>
                    <span class="font-medium">${{ (selectedOrder.total * 0.1).toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between text-sm border-t pt-2">
                    <span class="text-gray-900 font-semibold">Total</span>
                    <span class="text-gray-900 font-semibold">${{ (selectedOrder.total * 1.1).toFixed(2) }}</span>
                  </div>
                </div>
              </div>
  
              <!-- Status Update -->
              <div>
                <h4 class="text-sm font-medium text-gray-900 mb-3">Update Status</h4>
                <div class="flex items-center space-x-4">
                  <select 
                    v-model="selectedOrder.status" 
                    @change="updateOrderStatus(selectedOrder.id, $event.target.value)"
                    class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="placed">Placed</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                  </select>
                  <span :class="[
                    'px-3 py-1 text-xs font-semibold rounded-full',
                    statusColors[selectedOrder.status]
                  ]">
                    {{ selectedOrder.status.replace('_', ' ').toUpperCase() }}
                  </span>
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
        searchQuery: '',
        filterStatus: 'all',
        sortBy: 'newest',
        selectedOrder: null,
        statusColors: {
          placed: 'bg-yellow-100 text-yellow-800',
          confirmed: 'bg-blue-100 text-blue-800',
          out_for_delivery: 'bg-purple-100 text-purple-800',
          delivered: 'bg-green-100 text-green-800'
        },
        statusSelectColors: {
          placed: 'border-yellow-300 bg-yellow-50',
          confirmed: 'border-blue-300 bg-blue-50',
          out_for_delivery: 'border-purple-300 bg-purple-50',
          delivered: 'border-green-300 bg-green-50'
        }
      }
    },
    computed: {
      filteredOrders() {
        let filtered = this.orders
  
        // Apply status filter
        if (this.filterStatus !== 'all') {
          filtered = filtered.filter(order => order.status === this.filterStatus)
        }
  
        // Apply search filter
        if (this.searchQuery) {
          const query = this.searchQuery.toLowerCase()
          filtered = filtered.filter(order => 
            order.id.toLowerCase().includes(query) ||
            order.mobile.toLowerCase().includes(query) ||
            (order.customerName && order.customerName.toLowerCase().includes(query)) ||
            order.items.some(item => item.name.toLowerCase().includes(query)) ||
            order.deliveryAddress.street.toLowerCase().includes(query) ||
            order.deliveryAddress.city.toLowerCase().includes(query)
          )
        }
  
        // Apply sorting
        if (this.sortBy === 'newest') {
          filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        } else {
          filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        }
  
        return filtered
      },
      statusCounts() {
        const counts = {
          placed: 0,
          confirmed: 0,
          out_for_delivery: 0,
          delivered: 0
        }
        
        this.orders.forEach(order => {
          if (counts[order.status] !== undefined) {
            counts[order.status]++
          }
        })
        
        return counts
      }
    },
    async mounted() {
      await this.loadOrders()
    },
    methods: {
      async loadOrders() {
        try {
          this.loading = true
          const response = await fetch('http://localhost:3001/api/admin/orders')
          if (response.ok) {
            this.orders = await response.json()
            console.log('📦 Orders loaded:', this.orders.length)
          } else {
            console.error('Failed to load orders')
          }
        } catch (error) {
          console.error('Error loading orders:', error)
        } finally {
          this.loading = false
        }
      },
  
      async updateOrderStatus(orderId, newStatus) {
        try {
          const response = await fetch(`http://localhost:3001/api/admin/orders/${orderId}/status`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: newStatus })
          })
  
          if (response.ok) {
            // Update local state
            const order = this.orders.find(o => o.id === orderId)
            if (order) {
              order.status = newStatus
            }
            
            // Update selected order if it's the same
            if (this.selectedOrder && this.selectedOrder.id === orderId) {
              this.selectedOrder.status = newStatus
            }
            
            console.log(`✅ Order ${orderId} status updated to: ${newStatus}`)
          } else {
            alert('Failed to update order status')
          }
        } catch (error) {
          console.error('Failed to update order status:', error)
          alert('Failed to update order status. Please try again.')
        }
      },
  
      viewOrderDetails(order) {
        this.selectedOrder = { ...order }
      },
  
      formatDate(dateString) {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      }
    }
  }
  </script>