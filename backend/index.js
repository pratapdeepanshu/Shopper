const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const nodemailer = require("nodemailer");
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

// Database Connection With MongoDB
mongoose.connect("mongodb+srv://deepanshusingh:deepanshusingh123@cluster0.qrodxm3.mongodb.net/e-commerce");

// paste your mongoDB Connection string above with password
// password should not contain '@' special character


//Image Storage Engine 
const storage = multer.diskStorage({
  destination: './upload/images',
  filename: (req, file, cb) => {
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
  }
})
const upload = multer({ storage: storage })
app.post("/upload", upload.single('product'), (req, res) => {
  res.json({
    success: 1,
    image_url: `/images/${req.file.filename}`
  })
})


// Route for Images folder
app.use('/images', express.static('upload/images'));


// MiddleWare to fetch user from token
const fetchuser = async (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) {
    res.status(401).send({ errors: "Please authenticate using a valid token" });
  }
  try {
    const data = jwt.verify(token, "secret_ecom");
    req.user = data.user;
    next();
  } catch (error) {
    res.status(401).send({ errors: "Please authenticate using a valid token" });
  }
};


// Schema for creating user model
const Users = mongoose.model("Users", {
  name: { type: String },
  email: { type: String, unique: true },
  password: { type: String },
  cartData: { type: Object },
  date: { type: Date, default: Date.now() },
});


// Schema for creating Product
const Product = mongoose.model("Product", {
  id: { type: Number, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  new_price: { type: Number },
  old_price: { type: Number },
  date: { type: Date, default: Date.now },
  avilable: { type: Boolean, default: true },
});

// Schema for creating Order
const Order = mongoose.model("Order", {
  userId: { type: String, required: true },
  items: [{
    productId: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    size: { type: String },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    total: { type: Number, required: true }
  }],
  address: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    pinCode: { type: String, required: true }
  },
  total: { type: Number, required: true },
  status: { type: String, default: 'Placed' },
  date: { type: Date, default: Date.now }
});


// ROOT API Route For Testing
app.get("/", (req, res) => {
  res.send("Root");
});


// Create an endpoint at ip/login for login the user and giving auth-token
app.post('/login', async (req, res) => {
  console.log("Login");
  let success = false;
  let user = await Users.findOne({ email: req.body.email });
  if (user) {
    const passCompare = req.body.password === user.password;
    if (passCompare) {
      const data = {
        user: {
          id: user.id
        }
      }
      success = true;
      console.log(user.id);
      const token = jwt.sign(data, 'secret_ecom');
      res.json({ success, token });
    }
    else {
      return res.status(400).json({ success: success, errors: "please try with correct email/password" })
    }
  }
  else {
    return res.status(400).json({ success: success, errors: "please try with correct email/password" })
  }
})


//Create an endpoint at ip/auth for regestring the user & sending auth-token
app.post('/signup', async (req, res) => {
  console.log("Sign Up");
  let success = false;
  let check = await Users.findOne({ email: req.body.email });
  if (check) {
    return res.status(400).json({ success: success, errors: "existing user found with this email" });
  }
  let cart = {};
  for (let i = 0; i < 300; i++) {
    cart[i] = 0;
  }
  const user = new Users({
    name: req.body.username,
    email: req.body.email,
    password: req.body.password,
    cartData: cart,
  });
  await user.save();
  const data = {
    user: {
      id: user.id
    }
  }

  const token = jwt.sign(data, 'secret_ecom');
  success = true;
  res.json({ success, token })
})


// endpoint for getting all products data
app.get("/allproducts", async (req, res) => {
  let products = await Product.find({});
  console.log("All Products");
  res.send(products);
});


// endpoint for getting latest products data
app.get("/newcollections", async (req, res) => {
  let products = await Product.find({});
  let arr = products.slice(0).slice(-8);
  console.log("New Collections");
  res.send(arr);
});


// endpoint for getting womens products data
app.get("/popularinwomen", async (req, res) => {
  let products = await Product.find({ category: "women" });
  let arr = products.splice(0, 4);
  console.log("Popular In Women");
  res.send(arr);
});

// endpoint for getting womens products data
app.post("/relatedproducts", async (req, res) => {
  console.log("Related Products");
  const {category} = req.body;
  const products = await Product.find({ category });
  const arr = products.slice(0, 4);
  res.send(arr);
});


// Create an endpoint for saving the product in cart
app.post('/addtocart', fetchuser, async (req, res) => {
  console.log("Add Cart");
  let userData = await Users.findOne({ _id: req.user.id });
  userData.cartData[req.body.itemId] += 1;
  await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
  res.send("Added")
})


// Create an endpoint for removing the product in cart
app.post('/removefromcart', fetchuser, async (req, res) => {
  console.log("Remove Cart");
  let userData = await Users.findOne({ _id: req.user.id });
  if (userData.cartData[req.body.itemId] != 0) {
    userData.cartData[req.body.itemId] -= 1;
  }
  await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
  res.send("Removed");
})


// Create an endpoint for getting cartdata of user
app.post('/getcart', fetchuser, async (req, res) => {
  console.log("Get Cart");
  let userData = await Users.findOne({ _id: req.user.id });
  res.json(userData.cartData);

})


// Create an endpoint for adding products using admin panel
app.post("/addproduct", async (req, res) => {
  let products = await Product.find({});
  let id;
  if (products.length > 0) {
    let last_product_array = products.slice(-1);
    let last_product = last_product_array[0];
    id = last_product.id + 1;
  }
  else { id = 1; }
  const product = new Product({
    id: id,
    name: req.body.name,
    description: req.body.description,
    image: req.body.image,
    category: req.body.category,
    new_price: req.body.new_price,
    old_price: req.body.old_price,
  });
  await product.save();
  console.log("Saved");
  res.json({ success: true, name: req.body.name })
});


// Create an endpoint for removing products using admin panel
app.post("/removeproduct", async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  console.log("Removed");
  res.json({ success: true, name: req.body.name })
});

// Intelligent AI Chatbot with better responses
const generateResponse = async (message, role) => {
  const lowerMessage = message.toLowerCase();
  const words = lowerMessage.split(' ');
  
  try {
    // Extract numbers from message
    const numbers = message.match(/\d+/g);
    const hasNumber = numbers && numbers.length > 0;
    const firstNumber = hasNumber ? parseInt(numbers[0]) : null;

    // Specific lowest price queries (check first)
    if (words.some(w => ['lowest', 'cheapest', 'minimum', 'least'].includes(w))) {
      if (words.some(w => ['women', 'woman', 'female'].includes(w))) {
        const product = await Product.findOne({ category: 'women' }).sort({ new_price: 1 });
        return product ? `The lowest priced item in women's section is: ${product.name} at ₹${product.new_price}` : 'No women products found.';
      }
      if (words.some(w => ['men', 'man', 'male'].includes(w))) {
        const product = await Product.findOne({ category: 'men' }).sort({ new_price: 1 });
        return product ? `The lowest priced item in men's section is: ${product.name} at ₹${product.new_price}` : 'No men products found.';
      }
      if (words.some(w => ['product', 'item'].includes(w))) {
        const product = await Product.findOne({}).sort({ new_price: 1 });
        return product ? `The lowest priced item overall is: ${product.name} at ₹${product.new_price}` : 'No products found.';
      }
    }

    // PRODUCT QUERIES
    if (words.some(w => ['product', 'item', 'cloth', 'dress', 'shirt', 'pant', 'shoe', 'bag', 'accessory'].includes(w))) {
      // Search by name
      if (words.some(w => ['search', 'find', 'look', 'named', 'called'].includes(w))) {
        const searchTerm = message.replace(/search|find|look|for|named|called|product|item/gi, '').trim();
        if (searchTerm) {
          const products = await Product.find({ name: { $regex: searchTerm, $options: 'i' } }).limit(5);
          return products.length ? `Found products: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : `No products found matching "${searchTerm}".`;
        }
      }
      
      // Category filters
      if (words.some(w => ['women', 'woman', 'female', 'girl', 'ladies'].includes(w))) {
        const products = await Product.find({ category: 'women' }).limit(5);
        return products.length ? `Women's collection: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : 'No women products available.';
      }
      if (words.some(w => ['men', 'man', 'male', 'boy', 'guys'].includes(w))) {
        const products = await Product.find({ category: 'men' }).limit(5);
        return products.length ? `Men's collection: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : 'No men products available.';
      }
      if (words.some(w => ['kid', 'kids', 'child', 'children', 'baby'].includes(w))) {
        const products = await Product.find({ category: 'kid' }).limit(5);
        return products.length ? `Kids collection: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : 'No kids products available.';
      }
      
      // Price filters
      if (words.some(w => ['cheap', 'affordable', 'budget', 'low', 'minimum'].includes(w))) {
        const products = await Product.find({}).sort({ new_price: 1 }).limit(5);
        return `Most affordable products: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}`;
      }
      if (words.some(w => ['expensive', 'premium', 'luxury', 'high', 'maximum'].includes(w))) {
        const products = await Product.find({}).sort({ new_price: -1 }).limit(5);
        return `Premium products: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}`;
      }
      if (words.some(w => ['under', 'below', 'less']) && hasNumber) {
        const products = await Product.find({ new_price: { $lte: firstNumber } }).limit(5);
        return products.length ? `Products under ₹${firstNumber}: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : `No products under ₹${firstNumber}.`;
      }
      if (words.some(w => ['above', 'over', 'more']) && hasNumber) {
        const products = await Product.find({ new_price: { $gte: firstNumber } }).limit(5);
        return products.length ? `Products above ₹${firstNumber}: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}` : `No products above ₹${firstNumber}.`;
      }
      
      // Time-based filters
      if (words.some(w => ['latest', 'new', 'recent', 'newest', 'fresh'].includes(w))) {
        const products = await Product.find({}).sort({ date: -1 }).limit(5);
        return `Latest arrivals: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}`;
      }
      if (words.some(w => ['popular', 'trending', 'bestseller', 'top'].includes(w))) {
        const products = await Product.find({ category: 'women' }).limit(4); // Using women as popular
        return `Popular products: ${products.map(p => `${p.name} (₹${p.new_price})`).join(', ')}`;
      }
    }

    // CART & ORDER QUERIES
    if (words.some(w => ['cart', 'basket', 'bag', 'checkout', 'buy', 'purchase', 'order'].includes(w))) {
      if (words.some(w => ['add', 'put', 'place'].includes(w))) {
        return "To add items to cart, browse products and click the 'Add to Cart' button. You need to be logged in to use the cart feature.";
      }
      if (words.some(w => ['remove', 'delete', 'clear'].includes(w))) {
        return "You can remove items from your cart by clicking the remove button next to each item in your cart page.";
      }
      if (words.some(w => ['total', 'price', 'cost', 'amount'].includes(w))) {
        return "Your cart total is calculated automatically including all selected items. Visit the cart page to see the total amount.";
      }
      return "Cart features: Add items by clicking 'Add to Cart' on product pages, view your cart anytime, and proceed to checkout when ready.";
    }

    // USER & ACCOUNT QUERIES
    if (words.some(w => ['account', 'profile', 'login', 'signup', 'register', 'user'].includes(w))) {
      if (words.some(w => ['create', 'make', 'new', 'register', 'signup'].includes(w))) {
        return "To create an account, click 'Login' in the top menu, then select 'Sign Up Here' and fill in your details.";
      }
      if (words.some(w => ['login', 'signin', 'access'].includes(w))) {
        return "To login, click the 'Login' button in the top navigation and enter your email and password.";
      }
      if (words.some(w => ['forgot', 'reset', 'password'].includes(w))) {
        return "For password reset, please contact support. Currently, password reset feature is not implemented in the system.";
      }
      return "Account features: Create account, login/logout, manage your cart, and track your shopping history.";
    }

    // ADMIN QUERIES
    if (role === 'admin') {
      if (words.some(w => ['analytics', 'stats', 'statistics', 'data', 'report'].includes(w))) {
        const [productCount, userCount, categories] = await Promise.all([
          Product.countDocuments(),
          Users.countDocuments(),
          Product.distinct('category')
        ]);
        return `Analytics: ${productCount} products, ${userCount} users, Categories: ${categories.join(', ')}`;
      }
      if (words.some(w => ['user', 'customer', 'member'].includes(w))) {
        const users = await Users.find({}).sort({ date: -1 }).limit(5).select('name email date');
        return `Recent users: ${users.map(u => `${u.name} (${u.email})`).join(', ')}`;
      }
      if (words.some(w => ['add', 'create', 'new']) && words.some(w => ['product', 'item'])) {
        return "To add products, use the admin panel. Fill in product details: name, description, image, category, and prices.";
      }
      if (words.some(w => ['remove', 'delete']) && words.some(w => ['product', 'item'])) {
        return "To remove products, use the admin panel product list and click the delete button next to the product.";
      }
    }

    // WEBSITE FEATURES
    if (words.some(w => ['feature', 'function', 'can', 'do', 'help', 'service'].includes(w))) {
      const features = [
        "Browse products by category (Men, Women, Kids)",
        "Search and filter products by price",
        "Add items to cart and checkout",
        "User registration and login",
        "Admin panel for product management",
        "Responsive design for all devices"
      ];
      return `Our ecommerce platform features: ${features.join(', ')}`;
    }

    // CATEGORIES
    if (words.some(w => ['category', 'categories', 'section', 'type'].includes(w))) {
      const categories = await Product.distinct('category');
      const counts = await Promise.all(
        categories.map(cat => Product.countDocuments({ category: cat }))
      );
      return `Available categories: ${categories.map((cat, i) => `${cat} (${counts[i]} items)`).join(', ')}`;
    }

    // PRICING
    if (words.some(w => ['price', 'cost', 'expensive', 'cheap', 'range'].includes(w))) {
      const priceStats = await Product.aggregate([
        { $group: { _id: null, min: { $min: '$new_price' }, max: { $max: '$new_price' }, avg: { $avg: '$new_price' } } }
      ]);
      if (priceStats.length > 0) {
        const { min, max, avg } = priceStats[0];
        return `Price range: ₹${min} - ₹${max}, Average: ₹${Math.round(avg)}`;
      }
    }

    // GREETINGS
    if (words.some(w => ['hello', 'hi', 'hey', 'greetings', 'good'].includes(w))) {
      const greetings = {
        customer: "Hello! I'm your shopping assistant. Ask me about products, prices, categories, cart, or account features.",
        admin: "Welcome Admin! I can help with analytics, user management, product operations, and system insights.",
        support: "Hi! I'm here to help with any questions about products, orders, accounts, or technical issues."
      };
      return greetings[role];
    }



    // HELP & SUPPORT
    if (words.some(w => ['help', 'support', 'assist', 'guide', 'how'].includes(w))) {
      return "I can help you with: Product search, Price information, Categories, Cart management, Account creation, Login issues, and general shopping questions. Just ask me anything!";
    }

    // DEFAULT INTELLIGENT RESPONSE
    const totalProducts = await Product.countDocuments();
    const suggestions = [
      "Ask about products: 'show women products', 'cheap items under 500'",
      "Get help: 'how to add to cart', 'create account'",
      "Browse: 'latest products', 'popular items', 'categories'",
      role === 'admin' ? "Admin: 'show analytics', 'user stats'" : "Account: 'login help', 'cart features'"
    ];
    
    return `I have access to ${totalProducts} products and can help with any ecommerce question. Try: ${suggestions.join(' | ')}`;

  } catch (error) {
    console.error('Chatbot error:', error);
    return 'Database connection error. Please ensure the backend server is running and try again.';
  }
};

// Place Order endpoint
app.post('/placeorder', fetchuser, async (req, res) => {
  try {
    console.log('Place order request:', req.body);
    console.log('User ID:', req.user.id);
    
    const { items, address, total } = req.body;
    
    if (!items || !address || !total) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }
    
    const order = new Order({
      userId: req.user.id,
      items: items,
      address: address,
      total: total
    });
    
    await order.save();
    console.log('Order placed successfully:', order._id);
    res.json({ success: true, orderId: order._id });
  } catch (error) {
    console.error('Order placement error:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to place order' });
  }
});

// Get User Orders endpoint
app.post('/getorders', fetchuser, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get All Orders for Admin
app.get('/allorders', async (req, res) => {
  try {
    console.log('Admin fetching all orders');
    const orders = await Order.find({}).sort({ date: -1 });
    console.log(`Found ${orders.length} orders`);
    res.json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Update Order Status
app.post('/updateorderstatus', async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await Order.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: `Order ${status.toLowerCase()}` });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ success: false, error: 'Failed to update order status' });
  }
});

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'pratapdeepanshusingh@gmail.com',
    pass: 'emtk mmle dwha smhj'
  }
});

// Newsletter subscription endpoint
app.post('/subscribe', async (req, res) => {
  console.log('Newsletter subscription request:', req.body);
  try {
    const { email, name } = req.body;
    
    if (!email || !name) {
      return res.status(400).json({ success: false, error: 'Email and name are required' });
    }

    const mailOptions = {
      from: 'pratapdeepanshusingh@gmail.com',
      to: email,
      subject: 'Welcome to Shopper - Exclusive Promo Codes Inside!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
          <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #ff4141; text-align: center; margin-bottom: 20px;">Welcome to Shopper!</h2>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">Hi <strong>${name}</strong>,</p>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">Thank you for subscribing to Shopper!</p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff4141;">
              <h3 style="color: #ff4141; margin-bottom: 15px;">Here are your exclusive promo codes:</h3>
              <ul style="list-style: none; padding: 0;">
                <li style="margin: 10px 0; padding: 10px; background: white; border-radius: 5px; border: 1px solid #e0e0e0;">
                  <strong style="color: #ff4141;">ALPHA:</strong> GET ₹150 off
                </li>
                <li style="margin: 10px 0; padding: 10px; background: white; border-radius: 5px; border: 1px solid #e0e0e0;">
                  <strong style="color: #ff4141;">SIGMA:</strong> Get ₹100 off
                </li>
                <li style="margin: 10px 0; padding: 10px; background: white; border-radius: 5px; border: 1px solid #e0e0e0;">
                  <strong style="color: #ff4141;">DELTA:</strong> GET ₹50 off
                </li>
              </ul>
            </div>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">Happy Shopping!</p>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6; margin-top: 30px;">— Team Shopper</p>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
              <p style="font-size: 12px; color: #666;">Visit us at <a href="http://localhost:3000" style="color: #ff4141;">Shopper</a></p>
            </div>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to: ${email}`);
    
    res.json({ success: true, message: 'Subscription successful! Check your email for promo codes.' });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ success: false, error: 'Failed to send welcome email' });
  }
});

// Import the new intelligent chatbot
const { generateSmartResponse } = require('./chatbot.js');

// Enhanced Chatbot endpoint with intelligent responses
app.post('/chatbot', async (req, res) => {
  const { message, role = 'customer' } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  console.log(`Chatbot Query [${role}]: ${message}`);
  const reply = await generateSmartResponse(message, role, Product, Users);
  console.log(`Chatbot Response: ${reply.substring(0, 100)}...`);
  
  res.json({ reply, role });
});

// Starting Express Server
app.listen(port, (error) => {
  if (!error) console.log("Server Running on port " + port);
  else console.log("Error : ", error);
});