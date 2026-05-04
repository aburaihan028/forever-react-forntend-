import React, { use, useEffect, useState } from "react";
import { ShopContext } from "../context";
import Title from "./Title";
import ProductList from "./ProductList";

const RelatedProduct = ({ category, subCategory }) => {
  const { products } = use(ShopContext);

  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      let result = products.slice();

      result = result.filter((item) => category === item?.category);
      result = result.filter((item) => subCategory === item?.subCategory);

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRelated(result.slice(0, 4));
    }
  }, [category, products, subCategory]);

  return (
    <div className="my-24">
      <div className=" text-center text-3xl py-2">
        <Title text1={"RELATED"} text2={"PRODUCTS"} />
      </div>

      <ProductList product={related} />
    </div>
  );
};

export default RelatedProduct;
