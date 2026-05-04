import React, { use } from "react";
import Title from "./Title";
import ProductList from "./ProductList";
import { ShopContext } from "../context";

const LatestCollection = () => {
  const { products } = use(ShopContext);

  const latestProduct = products.slice(0, 10);
  return (
    <div className="my-10 px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTIONS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the.
        </p>
      </div>

      <ProductList product={latestProduct} />
    </div>
  );
};

export default LatestCollection;
