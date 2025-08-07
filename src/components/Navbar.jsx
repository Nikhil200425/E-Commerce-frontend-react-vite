import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Navbar(){
    const {cart} = useCart();
    return(
        <nav className="border-5 border-white rounded-full p-4 mb-4 flex justify-between justify-self-center gap-6 w-100 ">
            <Link to="/">Home</Link>
            <Link to="/products" >Products</Link>
            <Link to='/cart'>Cart ( {cart.length} )</Link>
        </nav>
    )
}