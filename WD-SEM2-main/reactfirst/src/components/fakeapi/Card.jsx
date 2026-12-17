import React from 'react'

function Card({ product, addToCart }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Image */}
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-56 w-full object-cover"
      />

      {/* Content */}
      <div className="p-5">

        {/* Category */}
        <p className="text-sm font-medium capitalize text-gray-500">
          {product.category}
        </p>

        {/* Title */}
        <h2 className="mt-2 line-clamp-2 text-xl font-bold text-gray-800">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-2">
          <span>⭐</span>

          <span className="text-sm text-gray-600">
            {product.rating}
          </span>
        </div>

        {/* Stock */}
        <p className="mt-2 text-sm text-gray-500">
          {product.stock} items left
        </p>

        {/* Price + Button */}
        <div className="mt-5 flex items-center justify-between">

          <p className="text-2xl font-bold text-green-600">
            ${product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default Card;

