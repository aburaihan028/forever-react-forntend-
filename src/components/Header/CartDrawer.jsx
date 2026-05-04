import { IoMdClose } from "react-icons/io";
import CartContents from "./CartContents";
import { use, useEffect, useState } from "react";
import { ShopContext } from "../../context";

const CartDrawer = ({ cartOpen, toggleCart }) => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    getCartAmount,
    delivery_fee,
    navigate,
  } = use(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    // console.log(tempData);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartData(tempData);
  }, [cartItems]);
  // or এতে state লাগবে না, auto sync থাকবে . useEffect না ব্যবহার করে direct derived data banano
  // const cartData = Object.entries(cartItems).flatMap(([id, sizes]) =>
  //   Object.entries(sizes)
  //     .filter(([_, qty]) => qty > 0)
  //     .map(([size, qty]) => ({
  //       _id: id,
  //       size,
  //       quantity: qty,
  //     }))
  // );

  return (
    <div
      className={`fixed to-0 right-0 w-3/4 sm:w-1/2 md:w-1/2 bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 h-[90vh] ${
        cartOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* close Btn */}
      <div className="flex justify-end p-4 ">
        <button onClick={toggleCart}>
          <IoMdClose className="h-6 w-6 text-gray-600 cursor-pointer" />
        </button>
      </div>
      {/* Cart contents with scrollable area */}
      <div className="p-4 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <CartContents
          cartData={cartData}
          products={products}
          currency={currency}
          updateQuantity={updateQuantity}
          getCartAmount={getCartAmount()}
          delivery_fee={delivery_fee}
        />
      </div>
      {/* Checkout button fixed at the bottom */}
      <div className="p-4 bg-white sticky bottom-0">
        <button
          onClick={() => {
            (toggleCart(), navigate("/place-order"));
          }}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Checkout
        </button>
        <p className="text-sm tracking-tighter text-gray-500 mt-2 text-center">
          Shipping, texes, and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default CartDrawer;
