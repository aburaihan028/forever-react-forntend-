import React from "react";
import { Link } from "react-router";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className=" text-white flex items-center justify-between">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <Link to={"/"}>
          <TbBrandMeta className="w-5 h-5" />
        </Link>
        <Link to={"/"}>
          <IoLogoInstagram className="w-5 h-5" />
        </Link>
        <Link to={"/"}>
          <RiTwitterXLine className="w-4 h-4" />
        </Link>
      </div>
      {/* middle */}
      <div className="text-sm">
        <span>we ship worldwide - Fast and reliable shippping!</span>
      </div>
      {/* right side */}
      <div className="text-sm">
        <a className="hover:text-gray-300"> +008 5577 55568</a>
      </div>
    </div>
  );
};

export default Topbar;
