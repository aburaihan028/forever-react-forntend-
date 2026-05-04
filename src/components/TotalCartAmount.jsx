import React from "react";
import Title from "./Title";

const TotalCartAmount = ({ currency, getCartAmount, delivery_fee }) => {
  return (
    <>
      {" "}
      <div className="text-xl">
        <Title text1={"TOTALS"} text2={"AMOUNTS"} />
      </div>
      <div className="flex flex-col gap-2 mt-4 text-sm">
        <div className="flex justify-between">
          <p className="text-gray-600">Subtotal</p>
          <p className="font-medium text-gray-600">
            {currency}
            {getCartAmount}.00
          </p>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between">
          <p className="text-gray-600">Shipping Fee</p>
          <p className="font-medium text-gray-600">
            {currency}
            {delivery_fee}.00
          </p>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between text-base font-bold text-black">
          <p>Total Amount</p>
          <p>
            {currency}
            {getCartAmount === 0 ? 0 : getCartAmount + delivery_fee}.00
          </p>
        </div>
      </div>
    </>
  );
};

export default TotalCartAmount;
