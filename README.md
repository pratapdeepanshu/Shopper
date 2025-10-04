# Shopper - Full Stack E-commerce Platform

A modern, feature-rich e-commerce platform built with React.js, Node.js, Express.js, and MongoDB. This project includes a customer-facing storefront, admin panel, and intelligent AI chatbot.

## 🚀 Features

### Customer Features
- **Product Browsing**: Browse products by categories (Men, Women, Kids)
- **Product Search & Sorting**: Sort by price (low-to-high, high-to-low) and latest arrivals
- **Size Selection**: Choose from S, M, L, XL, XXL sizes for products
- **Shopping Cart**: Add/remove items with quantity controls and size variants
- **Promo Codes**: Apply discount codes (ALPHA ₹150, SIGMA ₹100, DELTA ₹50)
- **User Authentication**: Secure login/signup with JWT tokens
- **Order Management**: Place orders with COD payment and track order history
- **Newsletter Subscription**: Subscribe to newsletter with welcome email and promo code
- **AI Chatbot**: Intelligent chatbot for product queries and customer support

### Admin Features
- **Admin Dashboard**: Statistics overview with order metrics
- **Product Management**: Add, edit, and remove products
- **Order Management**: View and update order status (Placed → Accepted → Delivered)
- **Admin Chatbot**: Specialized chatbot for admin operations
- **User Management**: View registered users and their data

### Technical Features
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Dynamic cart totals and order status
- **Email Integration**: Automated emails using Nodemailer
- **Secure Authentication**: Password hashing and JWT implementation
- **Database Integration**: MongoDB with Mongoose ODM
- **Role-based Access**: Separate interfaces for customers and admins

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **Context API** - State management
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Nodemailer** - Email service
- **Multer** - File uploads
- **CORS** - Cross-origin requests

## 📁 Project Structure

```
Full_Stack_Ecommerce/
├── frontend/                 # Customer React app (Port 3000)
│   ├── src/
│   │   ├── Components/      # Reusable components
│   │   ├── Pages/          # Page components
│   │   ├── Context/        # React Context
│   │   └── Assets/         # Images and static files
├── admin/                   # Admin React app (Port 3001)
│   ├── src/
│   │   ├── Components/     # Admin components
│   │   ├── Pages/         # Admin pages
│   │   └── Assets/        # Admin assets
├── backend/                # Node.js server (Port 4000)
│   ├── index.js           # Main server file
│   ├── chatbot.js         # AI chatbot logic
│   └── upload/            # Product images
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/pratapdeepanshu/Shopper.git
cd Shopper
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
```

Start backend server:
```bash
npm start
```
Backend runs on: http://localhost:4000

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on: http://localhost:3000

### 4. Admin Panel Setup
```bash
cd admin
npm install
npm start
```
Admin panel runs on: http://localhost:3001

## 📧 Email Configuration

1. Enable 2-factor authentication in your Gmail account
2. Generate an App Password for Gmail
3. Use the App Password in the `EMAIL_PASS` environment variable

## 🤖 AI Chatbot Features

The intelligent chatbot can handle:
- Product queries by category, price, and name
- Lowest/highest price product searches
- Shopping cart assistance
- Order tracking help
- General customer support
- Role-based responses (Customer vs Admin)

Example queries:
- "Show me the cheapest product in women section"
- "Find products under ₹500"
- "Latest arrivals in men category"

## 💳 Payment & Promo Codes

### Available Promo Codes
- **ALPHA**: ₹150 discount
- **SIGMA**: ₹100 discount  
- **DELTA**: ₹50 discount

### Payment Methods
- Cash on Delivery (COD)

## 📱 API Endpoints

### Authentication
- `POST /signup` - User registration
- `POST /login` - User login

### Products
- `GET /allproducts` - Get all products
- `GET /newcollections` - Get latest products
- `GET /popularinwomen` - Get popular women products
- `POST /addproduct` - Add new product (Admin)
- `POST /removeproduct` - Remove product (Admin)

### Cart & Orders
- `POST /addtocart` - Add item to cart
- `POST /removefromcart` - Remove item from cart
- `POST /getcart` - Get user cart
- `POST /placeorder` - Place new order
- `GET /orders` - Get user orders

### Other Services
- `POST /newsletter` - Newsletter subscription
- `POST /chatbot` - Chatbot interaction

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Input validation
- Role-based access control

## 🎨 UI/UX Features

- Modern, clean design
- Responsive layout for all devices
- Smooth animations and transitions
- Intuitive navigation
- Real-time feedback for user actions

## 📊 Admin Dashboard

- Order statistics with visual cards
- Product management interface
- Order status tracking
- User management
- Sales analytics

## 🚀 Deployment

### Frontend & Admin
```bash
npm run build
```

### Backend
Ensure all environment variables are set in production environment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Pratap Deepanshu**
- GitHub: [@pratapdeepanshu](https://github.com/pratapdeepanshu)

## 🙏 Acknowledgments

- React.js community for excellent documentation
- MongoDB for robust database solutions
- Express.js for powerful backend framework
- All contributors and testers

---

⭐ Star this repository if you found it helpful!