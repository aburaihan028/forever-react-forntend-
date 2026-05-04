import React from "react";
import { BiLogoMagento } from "react-icons/bi";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          {/* Brand Logo */}
          <Link to={"/"}>
            <BiLogoMagento className="text-4xl mb-6" />
          </Link>
          <p className="w-full md:w-2/3 text-gray-600">
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
            quia ullam blanditiis exercitationem voluptas mollitia neque
            laudantium rerum odit totam tempora deserunt maxime dolorum
            praesentium fugit consectetur, vitae sit atque.
          </p>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <div className="flex flex-col gap-1 text-gray-600">
            <Link>Home</Link>
            <Link>About us</Link>
            <Link>Delivery</Link>
            <Link>Privacy policy</Link>
          </div>
        </div>
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <div className="flex flex-col gap-1 text-gray-600">
            <p>+1-212-456-7890</p>
            <Link>contact@retro.com</Link>
          </div>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2026@ retro.com - All Right Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
