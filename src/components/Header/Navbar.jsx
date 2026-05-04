/* eslint-disable no-unused-vars */
import React, { use, useState } from "react";
import { Link } from "react-router";
import { BiLogoMagento } from "react-icons/bi";
import { FaUserCircle, FaOpencart } from "react-icons/fa";
import Search from "./Search";
import { SlMenu } from "react-icons/sl";
import CartDrawer from "./CartDrawer";
import { ShopContext } from "../../context";
const Navbar = () => {
  const { getCartCount } = use(ShopContext);

  const [user, setUser] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const toggleCart = () => {
    setCartOpen(!cartOpen);
  };

  const navLinks = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "Product", path: "/product" },
    { id: 3, name: "About", path: "/about" },
    { id: 4, name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav className="relative h-17.5 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-white text-gray-900 transition-all shadow">
        {/* Brand Logo */}
        <Link to={"/"}>
          <BiLogoMagento className="text-4xl" />
        </Link>
        {/* Desktop Menu Bar */}
        <ul className="hidden md:flex items-center space-x-8 md:pl-28">
          {navLinks.map(({ name, id, path }) => (
            <Link key={id} to={path}>
              {name}
            </Link>
          ))}
        </ul>

        <div className="flex items-center gap-x-5">
          <div className="hidden sm:flex items-center gap-6">
            {/* search bar */}
            <Search />

            {/* card */}
            <div className="relative cursor-pointer">
              <FaOpencart className="w-5 h-5" onClick={toggleCart} />
              <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-4.5 h-4.5 rounded-full">
                {getCartCount()}
              </button>
            </div>
          </div>
          {user ? (
            <FaUserCircle className="w-6 h-6" />
          ) : (
            <Link
              to={"/login"}
              className="cursor-pointer px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile menu */}

        <button
          aria-label="menu-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="menu-btn inline-block md:hidden active:scale-90 transition"
        >
          <SlMenu />
        </button>

        <div
          className={`absolute top-17.5 left-0 w-full bg-white shadow-sm p-6 md:hidden
  transition-all duration-300 ease-in-out
  ${
    menuOpen
      ? "opacity-100 translate-y-0 visible"
      : "opacity-0 -translate-y-4 invisible"
  }`}
        >
          <ul className="flex flex-col space-y-4 text-lg">
            {navLinks.map(({ id, name, path }) => (
              <Link
                key={id}
                to={path}
                onClick={() => setMenuOpen(false)}
                className="text-sm"
              >
                {name}
              </Link>
            ))}
          </ul>
        </div>
      </nav>
      <CartDrawer cartOpen={cartOpen} toggleCart={toggleCart} />
    </>
  );
};

export default Navbar;
