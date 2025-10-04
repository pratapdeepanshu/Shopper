import React, { useContext, useState } from "react";
import "./CartItems.css";
import cross_icon from "../Assets/cart_cross_icon.png";
import { ShopContext } from "../../Context/ShopContext";
import { backend_url, currency } from "../../App";
import { Link } from "react-router-dom";

const CartItems = () => {
  const {products} = useContext(ShopContext);
  const {cartItems,addToCart,removeFromCart,getTotalCartAmount} = useContext(ShopContext);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');

  const promoCodes = {
    'alpha': 150,
    'sigma': 100,
    'delta': 50
  };

  const applyPromoCode = () => {
    const code = promoCode.toLowerCase().trim();
    if (promoCodes[code]) {
      setDiscount(promoCodes[code]);
      setAppliedPromo(code.toUpperCase());
      alert(`Promo code ${code.toUpperCase()} applied! You saved ${currency}${promoCodes[code]}`);
    } else {
      alert('Invalid promo code');
    }
  };

  const removePromoCode = () => {
    setDiscount(0);
    setAppliedPromo('');
    setPromoCode('');
  };

  const getFinalTotal = () => {
    const subtotal = getTotalCartAmount();
    return Math.max(0, subtotal - discount);
  };

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Size</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {Object.keys(cartItems).map((itemKey) => {
        const cartItem = cartItems[itemKey];
        const product = products.find(p => p.id === cartItem.id);
        
        if (!product || cartItem.quantity <= 0) return null;
        
        return (
          <div key={itemKey}>
            <div className="cartitems-format-main cartitems-format">
              <img className="cartitems-product-icon" src={backend_url+product.image} alt="" />
              <p cartitems-product-title>{product.name}</p>
              <p>{currency}{product.new_price}</p>
              <p className="cartitems-size">{cartItem.size || 'N/A'}</p>
              <div className="cartitems-quantity">
                <button onClick={()=>{removeFromCart(itemKey)}}>-</button>
                <span>{cartItem.quantity}</span>
                <button onClick={()=>{addToCart(cartItem.id, cartItem.size)}}>+</button>
              </div>
              <p>{currency}{product.new_price * cartItem.quantity}</p>
              <img onClick={()=>{removeFromCart(itemKey)}} className="cartitems-remove-icon" src={cross_icon} alt="" />
            </div>
            <hr />
          </div>
        );
      })}
      
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>{currency}{getTotalCartAmount()}</p>
            </div>
            <hr />
            {discount > 0 && (
              <>
                <div className="cartitems-total-item">
                  <p>Discount ({appliedPromo})</p>
                  <p className="discount-amount">-{currency}{discount}</p>
                </div>
                <hr />
              </>
            )}
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>{currency}{getFinalTotal()}</h3>
            </div>
          </div>
          <Link to="/checkout">
            <button>PROCEED TO CHECKOUT</button>
          </Link>
        </div>
        <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here</p>
          <div className="promo-codes-info">
            <small>Available codes: ALPHA (₹150 off), SIGMA (₹100 off), DELTA (₹50 off)</small>
          </div>
          <div className="cartitems-promobox">
            <input 
              type="text" 
              placeholder="Enter promo code" 
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              disabled={appliedPromo !== ''}
            />
            {appliedPromo ? (
              <button onClick={removePromoCode} className="remove-promo">Remove</button>
            ) : (
              <button onClick={applyPromoCode}>Apply</button>
            )}
          </div>
          {appliedPromo && (
            <div className="applied-promo">
              <span>✅ {appliedPromo} applied - You saved {currency}{discount}!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItems;
