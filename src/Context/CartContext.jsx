import { createContext, useState } from "react";


const CartContext = createContext()

const CartProvider = ({children})=>{
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cartData");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
   const addToCart = (id,quantity,deleteButton,singleData)=>{
    const item = {id,quantity,...singleData}
    setCart([...cart,item])
   }
  return <CartContext.Provider value={{cart,setCart,addToCart}}>{children}</CartContext.Provider>
}

export {CartContext,CartProvider}