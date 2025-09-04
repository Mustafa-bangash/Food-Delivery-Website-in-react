import { createContext, useEffect, useState } from "react";
export const storeContext = createContext(null);
import { food_list } from "../assets/assets";
const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };
  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };
  const getTotalCartItem = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let cartInfo = food_list.find((product) => product._id === item);
        totalAmount += cartInfo.price * cartItems[item];
        console.log(totalAmount);
      }
    }
    return totalAmount;
  };

  const contextValue = {
    foodList: food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartItem,
  };

  return (
    <storeContext.Provider value={contextValue}>
      {props.children}
    </storeContext.Provider>
  );
};
export default StoreContextProvider;
