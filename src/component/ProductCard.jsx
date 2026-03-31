import { FaHeart, FaEye, FaStar } from "react-icons/fa";
import React from 'react'
import { useCart } from "../Context/CartContext";


export default function ProductCard({product}) {
  const { addToCart } = useCart();
  return (
    <div className="
      relative
      bg-white/10 
      backdrop-blur-xl 
      border border-white/20
      rounded-2xl 
      p-4 
      shadow-lg 
      hover:shadow-2xl 
      hover:scale-105 
      transition duration-300
      group
    ">

      {/* IMAGE */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover rounded-xl group-hover:scale-110 transition duration-300"
        />

        {/* ICONS */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-red-500 cursor-pointer">
            <FaHeart />
          </div>
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-blue-500 cursor-pointer">
            <FaEye />
          </div>
        </div>
      </div>

      {/* NAME */}
      <h2 className="mt-4 text-lg font-semibold tracking-wide">
        {product.name}
      </h2>

      {/* RATING */}
      <div className="flex items-center gap-1 text-yellow-400 mt-1">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className={i < Math.round(product.rating) ? "" : "opacity-30"} />
        ))}
        <span className="text-sm text-gray-300 ml-2">
          ({product.rating})
        </span>
      </div>

      {/* PRICE */}
      <div className="mt-2 flex items-center gap-3">
        <span className="text-gray-400 line-through text-sm">
          ${product.price}
        </span>
        <span className="text-yellow-400 text-lg font-bold">
          ${product.salePrice}
        </span>
      </div>

      {/* BUTTON */}
<button
  onClick={() => addToCart(product)}
  className="mt-4 w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold py-2 rounded-xl hover:from-yellow-300 hover:to-yellow-400 transition shadow-md hover:shadow-xl"
>
  Add to Cart
</button>
    </div>
  );
}