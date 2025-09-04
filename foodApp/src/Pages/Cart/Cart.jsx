import React, { useContext } from 'react'
import './Cart.css';
import { Link, useNavigate } from 'react-router-dom';
import { storeContext } from '../../Context/Context';
const Cart = () => {
  const {cartItems,foodList,removeFromCart,getTotalCartItem} = useContext(storeContext)
    const navigate  = useNavigate();
     
  return (
   <div className='cart'>
    <div className="cart-items">
      <div className="cart-items-title">
        <p>Items</p>
        <p>Title</p>
        <p>Prize</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <br />
      <hr />
      {foodList.map((item,key)=>{
           if(cartItems[item._id]>0){
            return(
              <>
              <div className='cart-items-title cart-items-item'>
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <p>${item.price}</p>
              <p>{cartItems[item._id]}</p>
              <p>${item.price*cartItems[item._id]}</p>
              <p className='cross'key={key} onClick={()=>{removeFromCart(item._id)}}>x</p>
              </div>
              <hr />
              </>
            )
           }
      })}
    </div>
    <div className="cart-bottom">
      <div className="cart-total">
        <h2>Cart Totals</h2>
        <div>
          <div className="cart-total-details">
            <p>subtotal</p>
            <p>{getTotalCartItem()}</p>
          </div>
           <hr />
          <div className="cart-total-details">
            <p>delivery fee</p>
            <p>{2}</p>
          </div>
           <hr />
          <div className="cart-total-details">
            <b>total</b>
            <b>{getTotalCartItem() === 0 ?"":getTotalCartItem()+2}</b>
          </div>
          <hr />
        </div>
     <button onClick={()=>navigate('/Order')}>Proceed to checkout</button> 
      </div>
      <div className="cart-promocode">
        <div>
          <p>if you have a promocode, enter it here</p>
          <div className="cart-promocode-input" >
      <input type="text" placeholder='promo code' />
   <button>submit</button>
          </div>
        </div>
      </div>
    </div>

   </div>
  )
}

export default Cart