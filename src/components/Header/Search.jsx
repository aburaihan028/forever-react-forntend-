import React, { use } from "react";
import { IoIosSearch } from "react-icons/io";
import { ShopContext } from "../../context";

const Search = () => {
  const { searchTerm, setSearchTerm } = use(ShopContext);

  const handleSearch = (e) => {
    e.preventDefault();
    // console.log("search", searchTerm);
  };

  return (
    <>
      {" "}
      <form
        onSubmit={handleSearch}
        className="hidden sm:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full"
      >
        <input
          className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products"
        />
        <button>
          <IoIosSearch className="w-5 h-5 cursor-pointer" />
        </button>
      </form>
    </>
  );
};

export default Search;
