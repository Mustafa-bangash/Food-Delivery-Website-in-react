import React, { useContext } from "react";
import "./PlaceOrder.css";
import { storeContext } from "../../Context/Context";
const PlaceOrder = () => {
  const {getTotalCartItem} = useContext(storeContext)
  return (
    <div className="place-order">
      <div className="place-order-left">
        <p className="title"> delivery information</p>
        <div className="multi-fields">
          <input type="text" placeholder="first name" />
          <input type="text" placeholder="last name" />
        </div>
        <input type="email" placeholder="Enter email" />
        <input type="text" placeholder="Enter street " />
        <div className="multi-fields">
          <input type="text" placeholder="Enter city" />
          <input type="text" placeholder="Enter state" />
        </div>
        <div className="multi-fields">
          <input type="text" placeholder="Zip code" />
          <input type="text" placeholder="Country" />
        </div>
        <input type="number" placeholder="Phone" />
      </div>
      <div className="place-order-right">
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
     <button>Proceed to payment</button> 
      </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
