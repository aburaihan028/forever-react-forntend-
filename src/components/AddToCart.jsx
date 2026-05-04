import React from "react";

const AddToCart = ({ variant = "card", onAddToCart }) => {
  const handleCart = (e) => {
    if (variant === "card") {
      e.preventDefault();
      e.stopPropagation();
    }

    onAddToCart?.();
  };

  const base = "text-sm bg-black text-white cursor-pointer transition";

  const styles = {
    card: "w-full mt-3 py-2 rounded-lg opacity-0 group-hover:opacity-100",
    details:
      "bg-black text-white px-8 py-3 text-sm active:bg-gray-700 cursor-pointer",
  };

  return (
    <button onClick={handleCart} className={`${base} ${styles[variant]}`}>
      Add to Cart
    </button>
  );
};

export default AddToCart;
