import React from "react";
import TotalCartAmount from "../TotalCartAmount";

const CartContents = ({
  cartData,
  products,
  currency,
  updateQuantity,
  getCartAmount,
  delivery_fee,
}) => {
  console.log(getCartAmount);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        Shopping Cart
      </h2>

      {cartData.map((item, index) => {
        const product = products.find((p) => p._id === item._id);
        return (
          <div
            key={index}
            className="flex justify-between items-start py-5 border-b border-gray-200 last:border-b-0"
          >
            {/* Left */}
            <div className="flex gap-4">
              <img
                src={product?.image?.[0]}
                alt={product?.name}
                className="w-24 h-28 object-cover rounded-lg border border-gray-200"
              />

              <div>
                <h3 className="font-medium text-gray-900 text-lg">
                  {product?.name}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Size: <span className="text-gray-700">{item?.size}</span> •
                  Color: <span className="text-gray-700">{item?.color}</span>
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item._id,
                        item.size,
                        item.quantity > 1 ? item.quantity - 1 : 0,
                      )
                    }
                    className="w-8 h-8 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition"
                  >
                    −
                  </button>
                  <span className="font-medium text-gray-800">
                    {item?.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item._id, item.size, item.quantity + 1)
                    }
                    className="w-8 h-8 border border-gray-300 rounded text-gray-700 hover:bg-gray-100 transition"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="text-right">
              <p className="font-semibold text-gray-900 text-lg">
                {currency}
                {product?.price}
              </p>

              <button
                onClick={() => updateQuantity(item?._id, item?.size, 0)}
                className="text-sm text-red-500 mt-3 hover:text-red-600 hover:underline transition"
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}

      {/* Total Amounts Section */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <TotalCartAmount
          currency={currency}
          getCartAmount={getCartAmount}
          delivery_fee={delivery_fee}
        />
      </div>
    </div>
  );
};

export default CartContents;
