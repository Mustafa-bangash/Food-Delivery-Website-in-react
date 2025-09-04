import React, { useContext } from 'react'
import './FoodDisplay.css';
import { storeContext } from '../../Context/Context';
import FoodItem from '../FoodItem/FoodItem';
const FoodDisplay = ({categary}) => {
    const {foodList} = useContext(storeContext)
    
  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className="food-display-list">
            {foodList.map((e,i)=>{
             if(categary === 'All' || categary === e.category){  
                return(
                    <FoodItem key={i} id ={e._id} name = {e.name} description= {e.description} price={e.price} image={e.image}/>
                )
                }
            })}
        </div>
    </div>
  )
}

export default FoodDisplay