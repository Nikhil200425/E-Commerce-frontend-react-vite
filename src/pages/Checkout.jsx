import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Checkout(){
    const navigate = useNavigate();
    const {cart, clearCart} = useCart();
    const [form,setForm] = useState({name:"", email:"", address:""})
    const total = cart.reduce((sum,item) => sum + parseFloat(item.price), 0)
    const handleChange = (e) => {
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            const payload = {
                ...form, items: cart
            };
            const res = await axios.post("http://localhost:3000/orders", payload)
            if(res.status === 201){
                alert("Checkout successfully")
                clearCart();
                navigate("/products")
            }else{
                alert("Error");
            }
        }catch(err){
            alert("Checkout failed")
        }
    }
    return(
        <div>
            <form onSubmit={handleSubmit} className="border p-4 border-amber-400 rounded-md ">
                <input name="name" placeholder="Name" onChange={handleChange} required autoComplete="given-name" className="w-full p-2 rounded-tl-xl rounded-br-xl border"/><br/><br/>
                <input name="email" placeholder="E-mail" onChange={handleChange} required className="w-full p-2 rounded-tl-xl rounded-br-xl border"/><br/><br/>
                <textarea name="address" placeholder="Address" onChange={handleChange} required className="w-full p-2 rounded-tl-xl rounded-br-xl border"/><br/><br/>
                <div className="border border-amber-50 rounded">
                    <h3 className="text-2xl">Summary</h3>
                    {cart.length === 0? (
                        <p>Cart is Empty!</p>
                    ):(
                        <ul>
                            {cart.map((item) => (
                                <li key={item.id}>
                                    <p>{item.name} : ₹ {item.price}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                    <h3>Total: ₹ {total}</h3>
                </div>
                <button type="submit" className="mt-3 bg-cyan-400">Place Order</button>
             </form>
        </div>
    )
}