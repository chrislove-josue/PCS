import React from 'react';

const Pagination = ({ totalItems, itemsPerPage, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const maxPagesToShow = 4;

  const getPaginationNumbers = () => {
    let pages = [];
    if (totalPages <= maxPagesToShow) {
      pages = [...Array(totalPages).keys()].map((i) => i + 1);
    } else {
      pages = [1, 2, "...", totalPages];
    }
    return pages;
  };

  return (
    <div className="flex space-x-2 items-center justify-center">
      {/* Chevron Gauche */}
      <div className="w-12 h-12 flex items-center justify-center bg-white border border-gray-500 rounded-md">
        <span className="text-[#FF4500] text-xl">{'<'}</span>
      </div>

      {/* Numéros de pages */}
      {getPaginationNumbers().map((num, index) => (
        <div
          key={index}
          className={`w-12 h-12 flex items-center justify-center border border-white rounded-md text-lg font-semibold cursor-pointer ${
            currentPage === num ? 'bg-[#FF4500] text-white' : 'text-white'
          }`}
          onClick={() => typeof num === 'number' && setCurrentPage(num)}
        >
          {num}
        </div>
      ))}

      {/* Chevron Droite */}
      <div className="w-12 h-12 flex items-center justify-center bg-white border border-gray-500 rounded-md">
        <span className="text-[#FF4500] text-xl">{'>'}</span>
      </div>
    </div>
  );
};

export default Pagination;
