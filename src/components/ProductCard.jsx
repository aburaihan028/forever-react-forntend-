import React from "react";
import { Link } from "react-router";
import AddToCart from "./AddToCart";

const ProductCard = ({ item }) => {
  return (
    <Link to={`/product/${item?._id}`}>
      <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition bg-white cursor-pointer group">
        {/* IMAGE */}
        <div className="w-full h-94 overflow-hidden relative">
          <img
            src={item?.image?.[0]}
            alt={item?.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />
        </div>

        {/* CONTENT */}
        <div className="p-4 space-y-2">
          <h2 className="text-lg font-semibold text-gray-800 truncate">
            {item?.name}
          </h2>

          <p className="text-sm text-gray-500">
            {item?.category} / {item?.subCategory}
          </p>

          <p className="text-lg font-bold text-black">${item?.price}</p>

          {/* SIZES */}
          <div className="flex flex-wrap gap-2 mt-2">
            {item?.sizes?.map((size, i) => (
              <span
                key={i}
                className="text-xs border px-2 py-1 rounded hover:bg-black hover:text-white transition"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
