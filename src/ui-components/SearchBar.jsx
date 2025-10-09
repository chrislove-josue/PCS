import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ placeholder = "Recherche..." }) => {
  return (
    <div className="flex w-full items-center space-x-2">
      <input
        type="text"
        placeholder={placeholder}
        className="p-2 bg-gray-300 text-sm rounded-sm w-full sm:w-64 flex-1 focus:outline-none"
      />
      <button
        type="button"
        className="bg-[#ff4500] p-3 rounded-sm flex items-center justify-center flex-shrink-0"
      >
        <FaSearch className="text-white" />
      </button>
    </div>
  );
};

export default SearchBar;
