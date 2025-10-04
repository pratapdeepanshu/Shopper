# Data Flow Diagram (DFD) - Full Stack E-commerce Project

## System Overview
This is a comprehensive 3-tier e-commerce application with Customer Frontend, Admin Panel, and Backend API.

## Level 0 DFD (Context Diagram)

```
                    ┌─────────────────┐
                    │                 │
         ┌─────────►│   E-COMMERCE    │◄─────────┐
         │          │     SYSTEM      │          │
         │          │                 │          │
         │          └─────────────────┘          │
         │                    │                  │
         │                    │                  │
         │                    ▼                  │
    ┌────────┐         ┌─────────────┐      ┌────────┐
    │Customer│         │   Database  │      │ Admin  │
    │        │         │  (MongoDB)  │      │        │
    └────────┘         └─────────────┘      └────────┘
         │                    ▲                  │
         │                    │                  │
         └────────────────────┼──────────────────┘
                              │
                    ┌─────────────────┐
                    │  Email Service  │
                    │   (Nodemailer)  │
                    └─────────────────┘
```

## Level 1 DFD (System Decomposition)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              E-COMMERCE SYSTEM                                      │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                     │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│  │   Product    │    │     User     │    │    Order     │    │   Chatbot    │     │
│  │ Management   │    │ Management   │    │ Management   │    │   Service    │     │
│  │   (P1)       │    │    (P2)      │    │    (P3)      │    │    (P4)      │     │
│  └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘     │
│         │                    │                    │                    │           │
│         │                    │                    │                    │           │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│  │    Cart      │    │ Newsletter   │    │   Payment    │    │    Email     │     │
│  │ Management   │    │   Service    │    │   Service    │    │   Service    │     │
│  │   (P5)       │    │    (P6)      │    │    (P7)      │    │    (P8)      │     │
│  └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘     │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## Level 2 DFD (Detailed Process Flow)

### Customer Frontend Flow
```
Customer ──► Authentication ──► Browse Products ──► Add to Cart ──► Checkout ──► Order Placed
    │              │                  │               │             │              │
    │              ▼                  ▼               ▼             ▼              ▼
    │         [User Store]      [Product Store]  [Cart Store]  [Order Store]  [Email Service]
    │
    └──► Newsletter ──► Chatbot ──► Order Tracking
           │             │              │
           ▼             ▼              ▼
    [Email Service] [AI Service]  [Order Store]
```

### Admin Panel Flow
```
Admin ──► Login ──► Dashboard ──► Manage Products ──► Manage Orders ──► Analytics
   │         │          │              │                │               │
   │         ▼          ▼              ▼                ▼               ▼
   │    [Auth Store] [Stats]    [Product Store]   [Order Store]    [Report Gen]
   │
   └──► Admin Chatbot ──► User Management
           │                    │
           ▼                    ▼
    [AI Service]          [User Store]
```

## Data Stores

### D1: Products Collection
```
{
  id: Number,
  name: String,
  description: String,
  image: String,
  category: String (men/women/kid),
  new_price: Number,
  old_price: Number,
  date: Date,
  available: Boolean
}
```

### D2: Users Collection
```
{
  name: String,
  email: String,
  password: String (hashed),
  cartData: Object,
  date: Date
}
```

### D3: Orders Collection
```
{
  userId: String,
  items: Array,
  amount: Number,
  address: Object,
  status: String,
  date: Date,
  payment: String
}
```

## Process Details

### P1: Product Management
**Inputs:** Product data from Admin
**Outputs:** Product list to Frontend, Product details
**Data Stores:** D1 (Products)
**Functions:**
- Add new products
- Update product details
- Remove products
- Fetch products by category
- Search products
- Sort products (price, date)

### P2: User Management
**Inputs:** User registration/login data
**Outputs:** Authentication tokens, User data
**Data Stores:** D2 (Users)
**Functions:**
- User registration
- User authentication
- Password hashing
- JWT token generation
- User profile management

### P3: Order Management
**Inputs:** Order data from checkout
**Outputs:** Order confirmation, Order status
**Data Stores:** D3 (Orders)
**Functions:**
- Place new orders
- Update order status
- Track orders
- Generate order statistics
- Order history retrieval

### P4: Chatbot Service
**Inputs:** User messages, Role context
**Outputs:** AI responses
**Data Stores:** D1 (Products for queries)
**Functions:**
- Natural language processing
- Product recommendations
- Price queries
- General assistance
- Role-based responses

### P5: Cart Management
**Inputs:** Product selections, Quantities, Sizes
**Outputs:** Cart totals, Cart items
**Data Stores:** D2 (Users - cartData)
**Functions:**
- Add items to cart (with size)
- Remove items from cart
- Update quantities
- Calculate totals
- Apply promo codes

### P6: Newsletter Service
**Inputs:** Email addresses
**Outputs:** Welcome emails with promo codes
**Data Stores:** Email logs
**Functions:**
- Email validation
- Send welcome emails
- Promo code generation
- Subscription management

### P7: Payment Service
**Inputs:** Order amount, Payment method
**Outputs:** Payment confirmation
**Functions:**
- Cash on Delivery processing
- Payment validation
- Transaction logging

### P8: Email Service
**Inputs:** Email templates, Recipient data
**Outputs:** Sent emails
**Functions:**
- SMTP configuration
- Email template processing
- Delivery confirmation
- Error handling

## Data Flow Paths

### 1. Product Browsing Flow
```
Customer → Frontend → Backend API → MongoDB → Product Data → Frontend → Customer
```

### 2. User Authentication Flow
```
Customer → Login Form → Backend → Password Validation → JWT Token → Frontend → Customer
```

### 3. Cart Operations Flow
```
Customer → Add to Cart → Frontend Context → Backend API → User Collection → Cart Update
```

### 4. Order Placement Flow
```
Customer → Checkout → Order Data → Backend → Order Collection → Email Service → Confirmation
```

### 5. Admin Management Flow
```
Admin → Admin Panel → Backend API → Database Operations → Response → Admin Panel
```

### 6. Chatbot Interaction Flow
```
User → Chat Message → Backend → AI Processing → Database Query → Response → User
```

## External Interfaces

### Frontend Ports
- Customer Frontend: Port 3000
- Admin Panel: Port 3001

### Backend Services
- Main API Server: Port 4000
- MongoDB: Default MongoDB port
- Email Service: Gmail SMTP (Port 587)

## Security Measures
- JWT Authentication
- Password hashing with bcrypt
- CORS configuration
- Input validation
- Role-based access control

## Technology Stack Data Flow
```
React (Frontend) ↔ Express.js (Backend) ↔ MongoDB (Database)
        ↕                    ↕                    ↕
   Context API        Mongoose ODM         Collections
        ↕                    ↕                    ↕
  Local Storage       JWT Auth           Indexed Queries
```

This DFD represents the complete data flow architecture of your e-commerce system with all major processes, data stores, and external entities clearly defined.