import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function CreateProduct() {
    const [form,setFrom] = useState({name: "", price: "", description: "",img_url: ""})
    const navigate = useNavigate();
    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            await axios.post("http://localhost:3000/products", form)
            alert("Product created")
            setFrom({name:"",description:"",price:"", img_url:""})
            navigate("/");
        }catch(err){
            alert("Error")
        }
    };  
    return(
        <div>
        <h2 className="text-3xl mt-3 mb-3">Add New Product</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-slate-600 rounded-md space-y-4 mt-4 p-4 ">
        <input placeholder="Name" onChange={(e) => setFrom({...form, name:e.target.value})} required className="w-full border border-purple-400 rounded-md p-2"/><br/>
        <input placeholder="Description" onChange={(e) => setFrom({...form, description:e.target.value})} required className="w-full border border-purple-400 rounded-md p-2"/><br/>
        <input type="number" placeholder="Price" onChange={(e) => setFrom({...form,price:e.target.value})} required className="w-full border border-purple-400 rounded-md p-2"/><br/>
        <input placeholder="IMG_URL" onChange={(e) => setFrom({...form,img_url:e.target.value})} required className="w-full border border-purple-400 rounded-md p-2"/><br/>
        <button type="submit" className="bg-blue-400 mb-3">Submit</button>
        </form>
        </div>
    );
}; 