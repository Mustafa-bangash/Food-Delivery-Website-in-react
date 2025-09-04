import React, { useContext, useState } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { storeContext } from '../../Context/Context';
const FoodItem = ({id, name, price, description, image }) => {
  
  const {cartItems, addToCart, removeFromCart} = useContext(storeContext)
  return (
    <div className='food-item'>
     <div className="food-item-image-container">
      <img className="food-item-image" src={image} alt="image" />
      {!cartItems[id]
      ?<img className="add" onClick={()=>addToCart(id)} src={assets.add_icon_white} alt=""/> 
       : <div className='food-item-counter'>
        <img src={assets.remove_icon_red} onClick={()=>removeFromCart(id)} alt="" />
        <p>{cartItems[id]}</p>
        <img src={assets.add_icon_green} alt="img" onClick={()=>addToCart(id)} />
       </div>  
    }
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className='food-item-desc'>
          {description}
        </p>
        <p className='food-item-price'>${price}</p>
      </div>
     </div>
    </div>
  )
}

export default FoodItem