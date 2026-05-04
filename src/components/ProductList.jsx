import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ product }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {product.map((item, index) => (
        <ProductCard key={index} item={item} />
      ))}
    </div>
  );
};

export default ProductList;
