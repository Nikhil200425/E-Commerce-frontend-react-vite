import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart(){
    const {cart,removeFromCart} = useCart();
    const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
    return(
        <div>
            <h2 className="mb-2">Shopping Cart</h2>
            {cart.length == 0? (
                <p>Cart is Empty!</p>
            ): (
                <>
                {cart.map((item) => (
                    <div key={item.id} className="border border-amber-50 rounded-md p-4 mb-3 mt-3 ">
                        <h3>{item.name}</h3>
                        <p>₹ {item.price}</p>
                        <button onClick={() => removeFromCart(item.id)} className="bg-red-500 mt-3 border border-black">Delete</button>
                    </div>
                ))}
                <p className="mt-4">Total: ₹ {total}</p>
                </>
            )}
            <Link to="/checkout" className="mt-8 inline-flex border border-amber-100 p-3 px-7 rounded-md bg-green-400">Checkout</Link>
        </div>
    )
}