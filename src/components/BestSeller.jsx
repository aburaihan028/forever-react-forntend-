import React, { use } from "react";
import { ShopContext } from "../context";
import Title from "./Title";
import ProductList from "./ProductList";

const BestSeller = () => {
  const { products } = use(ShopContext);

  const product = products
    .filter((item) => item.bestseller === true)
    .slice(0, 4);
  return (
    <div className="my-10 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="text-center py-8 text-3xl">
        <Title text1={"BEST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the.
        </p>
      </div>

      <ProductList product={product} />
    </div>
  );
};

export default BestSeller;
