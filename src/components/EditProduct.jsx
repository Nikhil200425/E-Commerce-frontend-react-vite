import { useParams,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";

export default function EditProduct(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [product,setProduct] = useState({name:"", description:"",price:"",img_url:""})
    useEffect(() => {
        axios.get(`http://localhost:3000/products/${id}`)
        .then((res) => setProduct(res.data))
        .catch(() => alert("Failed"))
    },[id])
    const handleChange = async(e) => {
        setProduct({...product, [e.target.name]: e.target.value});
    }
    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            await axios.put(`http://localhost:3000/products/${id}`, product)
            alert("Update Successfully");
            navigate(`/products/${id}`)
        }catch(err){
            alert("Update failed!");
        }
    };
    return(
        <div>
        <h2 className="text-3xl mt-3">Update the Product</h2>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto rounded-xl bg-slate-600 mt-4 p-4">
            <input name="name" placeholder="name" value={product.name} onChange={handleChange} required className="border border-purple-400 rounded-md w-full p-2"/><br/><br/>
            <input name="description" placeholder="description" value={product.description} onChange={handleChange} required className="border w-full p-2 border-purple-400 rounded-md"/><br/><br/>
            <input name="price" type="number" placeholder="Price" value={product.price} onChange={handleChange} required className="w-full border border-purple-400 rounded-md p-2"/><br/><br/>
            <input name="img_url" placeholder="Image URL" value={product.img_url} onChange={handleChange} required className="w-full border border-purple-400 rounded-md p-2"/><br/><br/>
            <button type="submit" className="bg-blue-400 mb-3 border border-black rounded-md">Save Changes</button>
        </form> 
        </div>
    )
}