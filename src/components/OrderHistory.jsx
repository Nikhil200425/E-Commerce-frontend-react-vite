import { Link,useNavigate } from "react-router-dom";
import React,{useState,useEffect} from "react";
import axios from "axios";

export default function OrderHistory(){

    const [orders,setOrders] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:3000/orders")
        .then((res) => setOrders(res.data))
        .catch((err) => alert("Error"))
    },[])
    return(
        <div>
            <h3 className="text-2xl mb-3">Order History</h3>
        <div>
        {orders.map((o) => (
            <div key={o.id} className="border border-white p-4 rounded-xl mb-3">
                <p className="font-bold">Name: {o.name}</p>
                <p>E-mail: {o.email}</p>
                <p>Address: {o.address}</p>
                <h4>Item purchased</h4>
                <ul>
                {o.items.map((item) => (
                    <li key={item.id} className="border border-white rounded-md mt-3">
                    {item.name} - ₹ {item.price}
                    </li>
                ))}
                </ul>
            </div>
        
        ))}
        </div>
        <Link to="/" className="inline-block border p-1 px-7 rounded-md bg-cyan-300">Back</Link>
        </div>
    )
}