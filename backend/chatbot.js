// Intelligent AI Chatbot
const generateSmartResponse = async (message, role, Product, Users) => {
  try {
    const lowerMessage = message.toLowerCase();
    
    // Handle specific lowest price queries first
    if (lowerMessage.includes('lowest') || lowerMessage.includes('cheapest')) {
      if (lowerMessage.includes('women')) {
        const product = await Product.findOne({ category: 'women' }).sort({ new_price: 1 });
        return product ? `🛍️ The lowest priced item in our women's section is: **${product.name}** at ₹${product.new_price}. It's a great deal!` : 'No women products found.';
      }
      if (lowerMessage.includes('men')) {
        const product = await Product.findOne({ category: 'men' }).sort({ new_price: 1 });
        return product ? `👔 The lowest priced item in our men's section is: **${product.name}** at ₹${product.new_price}. Perfect for budget shopping!` : 'No men products found.';
      }
    }

    // Greeting responses
    if (lowerMessage.match(/\b(hi|hello|hey|good morning|good afternoon)\b/)) {
      const roleGreeting = {
        customer: "Hello! 👋 Welcome to Shopper! I'm your personal shopping assistant. I can help you find products, check prices, or answer any questions. What are you looking for today?",
        admin: "Hello Admin! 👨‍💼 Welcome back to Shopper's admin panel. I can help with analytics, user management, and product operations. How can I assist?",
        support: "Hi there! 🛟 I'm your customer support assistant. I'm here to help resolve issues, answer questions, or guide you through our platform. What can I help with?"
      };
      return roleGreeting[role] || roleGreeting.customer;
    }

    // Product category queries
    if (lowerMessage.includes('women') || lowerMessage.includes('female')) {
      const products = await Product.find({ category: 'women' }).limit(5);
      if (products.length > 0) {
        return `Here are some great options from our women's collection:\n\n${products.map(p => `• **${p.name}** - ₹${p.new_price}`).join('\n')}\n\nWould you like to see more options? 👗`;
      }
    }

    if (lowerMessage.includes('men') || lowerMessage.includes('male')) {
      const products = await Product.find({ category: 'men' }).limit(5);
      if (products.length > 0) {
        return `Check out these items from our men's collection:\n\n${products.map(p => `• **${p.name}** - ₹${p.new_price}`).join('\n')}\n\nNeed help finding something specific? 👔`;
      }
    }

    if (lowerMessage.includes('kids') || lowerMessage.includes('children')) {
      const products = await Product.find({ category: 'kid' }).limit(5);
      if (products.length > 0) {
        return `Here are some adorable items from our kids collection:\n\n${products.map(p => `• **${p.name}** - ₹${p.new_price}`).join('\n')}\n\nKids grow so fast! 👶`;
      }
    }

    // Price-related queries
    if (lowerMessage.includes('cheap') || lowerMessage.includes('affordable')) {
      const products = await Product.find({}).sort({ new_price: 1 }).limit(5);
      return `Here are our most budget-friendly options:\n\n${products.map(p => `• **${p.name}** - ₹${p.new_price} (${p.category})`).join('\n')}\n\nDon't forget our promo codes: ALPHA (₹150 off), SIGMA (₹100 off), DELTA (₹50 off) 💰`;
    }

    // Shopping help
    if (lowerMessage.includes('cart') || lowerMessage.includes('add to cart')) {
      return "Adding items to your cart is easy! 🛒\n\n1. Browse products by category\n2. Click on any product\n3. Select your size\n4. Click 'Add to Cart'\n5. Login required for cart\n\nNeed help with anything else?";
    }

    if (lowerMessage.includes('promo') || lowerMessage.includes('discount')) {
      return "Great news! We have exclusive promo codes! 🎉\n\n💰 **ALPHA** - Get ₹150 off\n💰 **SIGMA** - Get ₹100 off\n💰 **DELTA** - Get ₹50 off\n\nApply at checkout to save money!";
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return "I'm here to help! 🤝\n\n**I can assist with:**\n• Finding products and deals\n• Shopping cart and checkout\n• Account creation and login\n• Promo codes and discounts\n• General shopping questions\n\nWhat do you need help with?";
    }

    // Admin specific queries
    if (role === 'admin') {
      if (lowerMessage.includes('analytics') || lowerMessage.includes('stats')) {
        const [productCount, userCount] = await Promise.all([
          Product.countDocuments(),
          Users.countDocuments()
        ]);
        return `📊 **Analytics Dashboard:**\n• Total Products: ${productCount}\n• Total Users: ${userCount}\n• Categories: Men, Women, Kids\n\nNeed more detailed analytics?`;
      }
    }

    // Default response
    return `I'd be happy to help! 😊\n\nI can assist with:\n• **Product recommendations** - Tell me what you're looking for\n• **Price comparisons** - Find the best deals\n• **Shopping guidance** - Cart, checkout, orders\n• **Promo codes** - ALPHA, SIGMA, DELTA for discounts\n\nWhat would you like to know? 🛍️`;

  } catch (error) {
    console.error('Smart chatbot error:', error);
    return "I'm having trouble right now, but I'm still here to help! Ask me about products, shopping, or general questions. What can I help you with? 😊";
  }
};

module.exports = { generateSmartResponse };