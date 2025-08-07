import React,{createContext, useContext, useState} from "react";
export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({children}) => {
    const [cart,setCart] = useState([]);

    const addToCart = (product) => {
        setCart((prev) => [...prev,product]);
        alert("Added to cart");
    }
    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    }
    const clearCart = () => setCart([]);
    return(
        <CartContext.Provider value={{cart, addToCart, removeFromCart, clearCart}}>
        {children}
        </CartContext.Provider>
    );
};