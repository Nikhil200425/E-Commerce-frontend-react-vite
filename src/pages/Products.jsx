import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Products List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
            <img src={p.img_url} alt={p.name} className="w-full h-48 object-cover rounded"/>
            <p className="text-lg font-semibold mt-4 text-black">{p.name}</p>
            <Link to={`/products/${p.id}`}className="text-black inline-block p-2 px-6 rounded-xl bg-gray-500 mt-2">View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
