import React from "react";

export default function ProductCard({ name, description, price, image, onAddToCart }) {
  return (
    <div className="bg-white rounded-lg w-[450px] h-[450px] shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <div className="h-75 bg-gray-200 overflow-hidden">
        <img
          src={image || ""}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-amber-700">${price}</span>
          <button
            onClick={() => onAddToCart({ name, price })}
            className="cursor-pointer bg-amber-300 hover:bg-amber-600 text-black font-bold px-4 py-2 rounded-lg transition"
          >
            Add to Cart 
          </button>
        </div>
      </div>
    </div>
  );
}
