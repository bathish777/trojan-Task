import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = 3001;

// Enable CORS for all routes - FIXED
app.use(cors({
  origin: '*', // Allow all origins for testing
  methods: ['GET', 'POST', 'PUT'],
  credentials: true
}));

app.use(express.json());

// Add request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

console.log('🚀 Starting StationeryPro Server...');

// In-memory database
let users = [];
let products = [
  {
    id: 1,
    title: 'Premium Ballpoint Pens',
    description: 'Smooth writing ballpoint pens - pack of 10',
    price: 12.99,
    discountPercentage: 5.0,
    rating: 4.5,
    stock: 94,
    brand: 'WriteWell',
    category: 'pens',
    thumbnail: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800&h=600&fit=crop']
  },
  {
    id: 2,
    title: 'A4 Professional Notebooks',
    description: 'High-quality A4 sized notebooks - pack of 3',
    price: 24.99,
    discountPercentage: 8.0,
    rating: 4.7,
    stock: 83,
    brand: 'NotebookPro',
    category: 'notebooks',
    thumbnail: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=600&fit=crop']
  },
  {
    id: 3,
    title: 'Colorful Highlighters',
    description: 'Assorted color highlighters - set of 6',
    price: 8.99,
    discountPercentage: 3.0,
    rating: 4.3,
    stock: 65,
    brand: 'BrightMark',
    category: 'highlighters',
    thumbnail: 'https://images.unsplash.com/photo-1622406423006-b11ef0a4b33a?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1622406423006-b11ef0a4b33a?w=800&h=600&fit=crop']
  },
  {
    id: 4,
    title: 'Sticky Notes Pack',
    description: 'Colorful sticky notes - 5 packs of assorted colors',
    price: 6.99,
    discountPercentage: 2.5,
    rating: 4.2,
    stock: 78,
    brand: 'StickyPlus',
    category: 'office-supplies',
    thumbnail: 'https://images.unsplash.com/photo-1600244581380-9115c74c1bf7?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1600244581380-9115c74c1bf7?w=800&h=600&fit=crop']
  },
  {
    id: 5,
    title: 'Art Marker Set',
    description: 'Professional art markers - set of 12 vibrant colors',
    price: 29.99,
    discountPercentage: 10.0,
    rating: 4.8,
    stock: 45,
    brand: 'ArtMaster',
    category: 'art-supplies',
    thumbnail: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=600&fit=crop']
  },
  {
    id: 6,
    title: 'Mechanical Pencils',
    description: 'Professional mechanical pencils - set of 5 with extra leads',
    price: 15.99,
    discountPercentage: 4.0,
    rating: 4.4,
    stock: 72,
    brand: 'PrecisionWrite',
    category: 'pencils',
    thumbnail: 'https://images.unsplash.com/photo-1585336261027-6abdf1a4c5cf?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1585336261027-6abdf1a4c5cf?w=800&h=600&fit=crop']
  },
  {
    id: 7,
    title: 'Desk Organizer',
    description: 'Wooden desk organizer with multiple compartments',
    price: 34.99,
    discountPercentage: 7.0,
    rating: 4.6,
    stock: 38,
    brand: 'OrganizePro',
    category: 'office-supplies',
    thumbnail: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&h=600&fit=crop']
  },
  {
    id: 8,
    title: 'Fountain Pen Set',
    description: 'Elegant fountain pen set with ink cartridges',
    price: 49.99,
    discountPercentage: 12.0,
    rating: 4.9,
    stock: 25,
    brand: 'LuxuryWrite',
    category: 'pens',
    thumbnail: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800&h=600&fit=crop']
  }
];

let orders = [];
let sessions = {};

// Middleware to verify session
const verifySession = (req, res, next) => {
  const sessionToken = req.headers.authorization?.replace('Bearer ', '');
  
  if (!sessionToken) {
    return res.status(401).json({ error: 'No session token provided' });
  }

  const session = sessions[sessionToken];
  if (!session || session.expiresAt < Date.now()) {
    delete sessions[sessionToken];
    return res.status(401).json({ error: 'Invalid or expired session' });
  }

  req.session = session;
  next();
};

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'StationeryPro Backend is running!',
    timestamp: new Date().toISOString(),
    endpoints: {
      products: 'GET /api/products',
      health: 'GET /api/health',
      orders: 'GET /api/orders (auth required)',
      admin: 'GET /api/admin/orders'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    products: products.length,
    users: users.length,
    orders: orders.length
  });
});

// Products endpoint - SIMPLE AND DIRECT
app.get('/api/products', (req, res) => {
  console.log('📦 GET /api/products - Returning', products.length, 'products');
  res.json(products);
});

// Test endpoint without /api prefix
app.get('/test', (req, res) => {
  res.json({ 
    message: 'Test endpoint working!',
    products_count: products.length
  });
});

// Single product endpoint
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

// Auth endpoints
app.post('/api/auth/send-otp', (req, res) => {
  const { mobile } = req.body;
  
  if (!mobile) {
    return res.status(400).json({ error: 'Mobile number is required' });
  }

  console.log(`📲 OTP requested for: ${mobile}`);
  
  res.json({ 
    success: true, 
    message: 'OTP sent successfully',
    demoOtp: '123456'
  });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const { mobile, otp } = req.body;

  if (otp === '123456') {
    let user = users.find(u => u.mobile === mobile);
    
    if (!user) {
      user = {
        id: uuidv4(),
        mobile,
        name: `User_${mobile.slice(-4)}`,
        createdAt: new Date().toISOString()
      };
      users.push(user);
    }

    const sessionToken = uuidv4();
    sessions[sessionToken] = {
      userId: user.id,
      mobile: user.mobile,
      expiresAt: Date.now() + 24 * 60 * 60 * 1000
    };
    
    res.json({
      success: true,
      user,
      sessionToken
    });
  } else {
    res.status(401).json({ error: 'Invalid OTP' });
  }
});

app.post('/api/auth/logout', verifySession, (req, res) => {
  const sessionToken = req.headers.authorization.replace('Bearer ', '');
  delete sessions[sessionToken];
  console.log(`👋 User logged out`);
  res.json({ success: true });
});

// Order endpoints
app.post('/api/orders', verifySession, (req, res) => {
  const { items, total, deliveryAddress } = req.body;
  
  const order = {
    id: 'ORD' + Date.now().toString().slice(-6),
    userId: req.session.userId,
    mobile: req.session.mobile,
    items: items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.thumbnail
    })),
    total,
    deliveryAddress,
    status: 'placed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  orders.push(order);
  console.log(`🛒 New order placed: ${order.id} by ${req.session.mobile}`);
  
  res.json({ success: true, order });
});

app.get('/api/orders', verifySession, (req, res) => {
  const userOrders = orders.filter(order => order.userId === req.session.userId);
  console.log(`📋 Returning ${userOrders.length} orders for user ${req.session.mobile}`);
  res.json(userOrders);
});

// Admin endpoints
app.get('/api/admin/orders', (req, res) => {
  const ordersWithUser = orders.map(order => {
    const user = users.find(u => u.id === order.userId);
    return {
      ...order,
      customerName: user?.name || 'Unknown Customer'
    };
  });
  console.log(`👨‍💼 Admin requested orders, returning ${ordersWithUser.length} orders`);
  res.json(ordersWithUser);
});

app.put('/api/admin/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const orderId = req.params.id;

  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();

  console.log(`📦 Order ${orderId} status updated to: ${status}`);
  
  res.json({ success: true, order });
});

app.get('/api/admin/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  const user = users.find(u => u.id === order.userId);
  const orderWithUser = {
    ...order,
    customerName: user?.name || 'Unknown Customer'
  };
  
  res.json(orderWithUser);
});

// Catch-all for undefined routes
app.use('*', (req, res) => {
  console.log(`❌ 404 - Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ 
    error: 'Route not found',
    requested: `${req.method} ${req.originalUrl}`,
    availableEndpoints: [
      'GET /',
      'GET /api/health', 
      'GET /api/products',
      'GET /test',
      'POST /api/auth/send-otp',
      'POST /api/auth/verify-otp',
      'POST /api/orders (auth)',
      'GET /api/orders (auth)',
      'GET /api/admin/orders',
      'PUT /api/admin/orders/:id/status'
    ]
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎯 Server running on http://localhost:${PORT}`);
  console.log(`🎯 Also accessible on http://127.0.0.1:${PORT}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
  console.log(`📦 Products: http://localhost:${PORT}/api/products`);
  console.log(`🧪 Test: http://localhost:${PORT}/test`);
  console.log(`📚 Products loaded: ${products.length} stationery items`);
  console.log('──────────────────────────────────────────');
  console.log('🛍️  Available Products with Real Images:');
  products.forEach(product => {
    console.log(`   • ${product.title} - $${product.price}`);
  });
  console.log('──────────────────────────────────────────');
});