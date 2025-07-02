import React from 'react';
import { FaSearch } from 'react-icons/fa';

const SearchBar = ({ placeholder = "Recherche..." }) => {
  return (
    <div className="flex justify-end items-center space-x-4">
      <input
        type="text"
        placeholder={placeholder} 
        className="p-2 bg-gray-300 text-sm  rounded-sm w-48 sm:w-64"
      />
      <div className="bg-custom-orange p-3 rounded-sm">
        <FaSearch className="text-white" />
      </div>
    </div>
  );
};

export default SearchBar;
