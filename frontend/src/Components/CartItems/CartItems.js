

import React, { useContext } from 'react';
import './CartItem.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

const CartItems = () => {
    const { getDefaultCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

    // Check if there are any items in the cart
    const cartHasItems = Object.values(cartItems).some((quantity) => quantity > 0);

    return (
        <div className='cartitems'>
            {cartHasItems ? (
                <>
                    <div className='cartitems-format-main'>
                        <p>Product</p>
                        <p>Title</p>
                        <p>Price</p>
                        <p>Quantity</p>
                        <p>Total</p>
                        <p>Remove</p>
                    </div>
                    <hr />
                    {/* {all_product.map((e, index) => {
                        if (cartItems[e.id] > 0) {
                            return (
                                <div key={index}>
                                    <div className='cartitems-format cartitems-format-main'>
                                        <img src={+"/images"+e.image} alt={`Product image of ${e.name}`} className='carticon-product-icon' />
                                        <p>{e.name}</p>
                                        <p>${e.new_price}</p>
                                        <button className='cartitems-quantity'>{cartItems[e.id]}</button>
                                        <p>${e.new_price * cartItems[e.id]}</p>
                                        <img className='cartitems-remove-icon' src={remove_icon} onClick={() => { removeFromCart(e.id); }} alt='Remove from cart' />
                                    </div>
                                    <hr />
                                </div>
                            );
                        }
                        return null;
                    })} */}
                    {all_product.map((e, index) => {
  if (cartItems[e.id] > 0) {
    return (
      <div key={index}>
        <div className='cartitems-format cartitems-format-main'>
          <img 
            src={e.image}   // ✅ Correct path if images are in public/images
            alt={e.image} 
            className='carticon-product-icon' 
          />
          <p>{e.name}</p>
          <p>${e.new_price}</p>
          <button className='cartitems-quantity'>{cartItems[e.id]}</button>
          <p>${e.new_price * cartItems[e.id]}</p>
          <img 
            className='cartitems-remove-icon' 
            src={remove_icon} 
            onClick={() => { removeFromCart(e.id); }} 
            alt='Remove from cart' 
          />
        </div>
        <hr />
      </div>
    );
  }
  return null;
})}

                    <div className='cartitems-down'>
                        <div className='cartitems-total'>
                            <h1>Cart Totals</h1>
                            <div>
                                <div className='cartitems-total-item'>
                                    <p>Subtotal</p>
                                    <p>${getDefaultCartAmount()}</p>
                                </div>
                                <hr />
                                <div className='cartitems-total-item'>
                                    <p>Shipping fee</p>
                                    <p>Free</p>
                                </div>
                                <hr />
                                <div className='cartitems-total-item'>
                                    <h3>Total</h3>
                                    <h3>${getDefaultCartAmount()===0?0:getDefaultCartAmount()+2}</h3>
                                </div>
                            </div>
                            <button>PROCEED TO CHECKOUT</button>
                        </div>
                        <div className='cartitems-promocode'>
                            <p>If you have a promo code, enter it here</p>
                            <div className='cartitems-promobox'>
                                <input type='text' placeholder='Promo code' />
                                <button>Submit</button>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <p>Your cart is empty. Start shopping now!</p>
            )}
        </div>
    );
};

export default CartItems;
