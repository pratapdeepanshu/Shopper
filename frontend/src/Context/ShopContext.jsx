import React, { createContext, useEffect, useState } from "react";
import { backend_url } from "../App";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {

  const [products, setProducts] = useState([]);

  const getDefaultCart = () => {
    let cart = {};
    for (let i = 0; i < 300; i++) {
      cart[i] = 0;
    }
    return cart;
  };

  const [cartItems, setCartItems] = useState({});
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${backend_url}/allproducts`)
      .then((res) => res.json())
      .then((data) => setProducts(data))

    if (localStorage.getItem("auth-token")) {
      fetch(`${backend_url}/getcart`, {
        method: 'POST',
        headers: {
          Accept: 'application/form-data',
          'auth-token': `${localStorage.getItem("auth-token")}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(),
      })
        .then((resp) => resp.json())
        .then((data) => { setCartItems(data) });
        
      // Load orders (try backend first, fallback to localStorage)
      fetchOrdersFromBackend();
    }
  }, [])

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const itemKey in cartItems) {
      if (cartItems[itemKey].quantity > 0) {
        try {
          let itemInfo = products.find((product) => product.id === cartItems[itemKey].id);
          totalAmount += cartItems[itemKey].quantity * itemInfo.new_price;
        } catch (error) {}
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const itemKey in cartItems) {
      if (cartItems[itemKey].quantity > 0) {
        totalItem += cartItems[itemKey].quantity;
      }
    }
    return totalItem;
  };

  const addToCart = (itemId, size = null) => {
    if (!localStorage.getItem("auth-token")) {
      alert("Please Login");
      return;
    }
    const itemKey = `${itemId}_${size || 'nosize'}`;
    setCartItems((prev) => ({
      ...prev,
      [itemKey]: {
        id: itemId,
        size: size,
        quantity: (prev[itemKey]?.quantity || 0) + 1
      }
    }));
    if (localStorage.getItem("auth-token")) {
      fetch(`${backend_url}/addtocart`, {
        method: 'POST',
        headers: {
          Accept: 'application/form-data',
          'auth-token': `${localStorage.getItem("auth-token")}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
    }
  };

  const removeFromCart = (itemKey) => {
    setCartItems((prev) => {
      const newCart = { ...prev };
      if (newCart[itemKey] && newCart[itemKey].quantity > 1) {
        newCart[itemKey] = { ...newCart[itemKey], quantity: newCart[itemKey].quantity - 1 };
      } else {
        delete newCart[itemKey];
      }
      return newCart;
    });
    if (localStorage.getItem("auth-token")) {
      const itemId = itemKey.split('_')[0];
      fetch(`${backend_url}/removefromcart`, {
        method: 'POST',
        headers: {
          Accept: 'application/form-data',
          'auth-token': `${localStorage.getItem("auth-token")}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "itemId": itemId }),
      })
    }
  };

  const placeOrder = async (orderData) => {
    if (!localStorage.getItem("auth-token")) {
      alert("Please login to place order");
      return;
    }

    const orderItems = Object.keys(cartItems).map(itemKey => {
      const cartItem = cartItems[itemKey];
      const product = products.find(p => p.id === cartItem.id);
      
      if (!product) return null;
      
      return {
        productId: product.id,
        name: product.name,
        image: product.image,
        size: cartItem.size,
        quantity: cartItem.quantity,
        price: product.new_price,
        total: product.new_price * cartItem.quantity
      };
    }).filter(item => item && item.quantity > 0);

    const orderPayload = {
      items: orderItems,
      address: orderData,
      total: getTotalCartAmount()
    };

    try {
      // Try backend first
      console.log('Placing order to backend:', orderPayload);
      const response = await fetch(`${backend_url}/placeorder`, {
        method: 'POST',
        headers: {
          'auth-token': localStorage.getItem("auth-token"),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload),
      });

      console.log('Backend response status:', response.status);
      const result = await response.json();
      console.log('Backend response:', result);

      if (response.ok && result.success) {
        // Backend success - fetch updated orders
        await fetchOrdersFromBackend();
        setCartItems({});
        console.log('Order placed successfully in backend');
        return { success: true };
      }
      throw new Error(`Backend failed: ${result.error || 'Unknown error'}`);
    } catch (error) {
      console.error('Backend failed, using localStorage:', error);
      
      // Fallback to localStorage
      const newOrder = {
        _id: Date.now().toString(),
        date: new Date(),
        items: orderItems.map(item => ({ ...item, id: item.productId })),
        total: getTotalCartAmount(),
        address: orderData,
        status: 'Placed'
      };

      const existingOrders = JSON.parse(localStorage.getItem('user-orders') || '[]');
      const updatedOrders = [newOrder, ...existingOrders];
      localStorage.setItem('user-orders', JSON.stringify(updatedOrders));
      
      setOrders(updatedOrders);
      setCartItems({});
      return { success: true };
    }
  };

  const fetchOrdersFromBackend = async () => {
    try {
      const response = await fetch(`${backend_url}/getorders`, {
        method: 'POST',
        headers: {
          'auth-token': localStorage.getItem("auth-token"),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });
      
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
        return true;
      }
    } catch (error) {
      console.log('Failed to fetch from backend, using localStorage');
    }
    
    // Fallback to localStorage
    const savedOrders = JSON.parse(localStorage.getItem('user-orders') || '[]');
    setOrders(savedOrders);
    return false;
  };

  const contextValue = { products, getTotalCartItems, cartItems, orders, addToCart, removeFromCart, getTotalCartAmount, placeOrder };
  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
