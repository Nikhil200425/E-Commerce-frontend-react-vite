import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const {addToCart} = useCart();

  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => alert("Error loading product"));
  }, [id]);

  const handleDelete = async(id) => {
    await axios.delete(`http://localhost:3000/products/${id}`);
    alert("Deleted");
    navigate("/products");
  }

  if (!product) return <div className="text-center text-gray-500">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <img src={product.img_url} alt={product.name}className="w-full h-94 object-cover rounded-md shadow"/>
      <p className="mt-4 text-gray-700 text-lg">{product.description}</p>
      <p className="mt-2 text-green-600 text-xl font-semibold mb-4">₹ {product.price}</p>
      <button onClick={() => handleDelete(id)} className="bg-red-500">Delete</button>
      <button onClick={() => navigate(`/products/${id}/edit`)} className="ml-9 bg-amber-300 p-3 px-7">Edit</button>
      <Link to="/products" className="ml-9 inline-block p-3 px-7 rounded-xl bg-black text-white ">Back</Link><br/>
      <button onClick={() => addToCart(product)} className="mt-4 bg-purple-300">Add to Cart</button>
    </div>
  );
}
