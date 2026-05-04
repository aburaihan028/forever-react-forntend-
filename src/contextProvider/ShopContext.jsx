import { useEffect, useState } from "react";
import { products } from "../assets/frontend_assets/assets";
import { ShopContext } from "../context";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const ShopContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const currency = "$";
  const delivery_fee = 10;

  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState({});

  // Add to Cart product Items
  const addToCart = async (itemId, size) => {
    if (!size) {
      toast.error("Slelect Product size");
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);
  };

  useEffect(() => {
    // console.log(cartItems);
  }, [cartItems]);

  // ---- AddToCart product Counts --------
  // const getCartCount = () => {
  //   let totalCount = 0;

  //   for (const itemId in cartItems) {
  //     for (const size in cartItems[itemId]) {
  //       const quantity = cartItems[itemId][size];

  //       if (typeof quantity === "number") {
  //         totalCount += quantity;
  //       }
  //     }
  //   }

  //   return totalCount;
  // }; or (modern JS version)
  const getCartCount = () => {
    return Object.values(cartItems).reduce((total, sizes) => {
      return total + Object.values(sizes).reduce((sum, qty) => sum + qty, 0);
    }, 0);
  };

  // ---------- Shoping Cart quantity update -----------
  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);

    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };
  // or
  // const updateQuantity = (itemId, size, quantity) => {
  //   let cartData = structuredClone(cartItems);

  //   if (quantity === 0) {
  //     delete cartData[itemId][size];

  //     // remove product if no sizes left
  //     if (Object.keys(cartData[itemId]).length === 0) {
  //       delete cartData[itemId];
  //     }
  //   } else {
  //     cartData[itemId][size] = quantity;
  //   }

  //   setCartItems(cartData);
  // };

  // ----------- Add To Cart Products Total Amount ------------------------
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemsId in cartItems) {
      let itemInfo = products.find((product) => product._id === itemsId);

      for (const item in cartItems[itemsId]) {
        try {
          if (cartItems[itemsId][item] > 0) {
            totalAmount += itemInfo.price * cartItems[itemsId][item];
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
    return totalAmount;
  };
  // or modern version
  // const getCartAmount = () => {
  //   return Object.entries(cartItems).reduce((total, [itemId, sizes]) => {
  //     const product = products.find((p) => p._id === itemId);
  //     if (!product) return total;

  //     const itemTotal = Object.values(sizes).reduce(
  //       (sum, qty) => sum + product.price * qty,
  //       0
  //     );

  //     return total + itemTotal;
  //   }, 0);
  // };

  const value = {
    products,
    currency,
    delivery_fee,
    searchTerm,
    setSearchTerm,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
  };

  return <ShopContext value={value}>{children}</ShopContext>;
};
export default ShopContextProvider;
