import { Link } from "react-router-dom";

import React from 'react'

const Home = () => {
  return (
    <div>
    <h2 className="text-3xl mb-4 text-amber-700 mt-50">Welcome to Store</h2>
    <div className="mt-70">
      <Link to="/products" className="inline-block border p-3 px-9 bg-slate-600 rounded-md flex">Show</Link>
      <Link to="/createProduct" className="ml-6 inline-block border bg-blue-500 rounded-md p-3 px-3">Add New Product</Link>
      <Link to="/orderHistory" className="ml-6 inline-block border rounded-md p-3 px-3 bg-red-400">Order History</Link>
    </div>
    </div>
  )
}

export default Home
