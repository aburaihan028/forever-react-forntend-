import React, { use, useEffect, useState } from "react";
import { useParams } from "react-router";
import { ShopContext } from "../context";
import { assets } from "../assets/frontend_assets/assets";
import RelatedProduct from "../components/RelatedProduct";
import AddToCart from "../components/AddToCart";

const ProductDetails = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = use(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    // productId ba products change holei shudhu eita cholbe
    const item = products.find((p) => p._id === productId);
    if (item) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProductData(item);
      setImage(item.image?.[0] || ""); // initially set first image
    }
  }, [productId, products]);

  return (
    <div className="pt-10 transition-opacity ease-in duration-500 opacity-100 px-6 md:px-16 lg:px-24 xl:px-32">
      {/* Product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* product Image */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll scrollbar-hide justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData?.image?.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                alt=""
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer"
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            {image && <img src={image} alt="" className="w-full h-auto" />}
          </div>
        </div>
        {/*  ======= Product Info ========== */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData?.name}</h1>
          <div className=" flex items-center gap-1 mt-2">
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_dull_icon} className="w-3.5" alt="" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productData?.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData?.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData?.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border cursor-pointer py-2 px-4 bg-gray-100 ${item === size ? "border-orange-400" : "border-gray-300"}`}
                >
                  {" "}
                  {item}
                </button>
              ))}
            </div>
          </div>
          {/* Add to cart Button */}
          <AddToCart
            variant="details"
            onAddToCart={() => {
              addToCart(productData._id, size);
            }}
          />

          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            {" "}
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* -------------- Description & Reviews --------------- */}
      <div className="mt-20">
        {/* Tabs */}
        <div className="flex mb-1">
          <b className="px-5 py-3 text-sm border-b-2 border-black">
            Description
          </b>
          <p className="px-5 py-3 text-sm text-gray-500">Reviews (122)</p>
        </div>

        {/* Content */}
        <div className="border px-6 py-6 text-sm text-gray-500 flex flex-col gap-4">
          <p>
            An e-commerce website is an online platform that facilitates the
            buying and selling of products or services over the internet...
          </p>
          <p>
            E-commerce websites typically display products or services along
            with detailed descriptions, images, prices, and any available
            variations...
          </p>
        </div>
      </div>

      {/* ---------------- RELATED PRODUCTS -------------------- */}

      <RelatedProduct
        category={productData?.category}
        subCategory={productData?.subCategory}
      />
    </div>
  );
};

export default ProductDetails;
