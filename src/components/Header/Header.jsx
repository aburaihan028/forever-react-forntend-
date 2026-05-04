import React from "react";
import Navbar from "./Navbar";
import Topbar from "./Topbar";
import CartDrawer from "./CartDrawer";

const Header = () => {
  return (
    <>
      <div className="text-sm text-white w-full">
        <div className="bg-linear-to-r from-violet-500 via-[#9938CA] to-[#E0724A]">
          <div className="text-center font-medium py-2 px-6 md:px-16 lg:px-24 xl:px-32">
            <Topbar />
          </div>
        </div>
        <Navbar />
      </div>
      <CartDrawer />
    </>
  );
};

export default Header;
