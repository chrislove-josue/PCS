import React from 'react';
import { FaRegClock, FaChevronRight } from 'react-icons/fa';

const ArticleCard = ({ imageUrl, date, title, description }) => {
  return (
    <div className="bg-white shadow-lg overflow-hidden">
      <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}></div>
      <div className="p-4">
        <div className="flex items-center text-gray-500 space-x-2">
          <FaRegClock className="text-red-500" />
          <span className="text-sm">{date}</span>
        </div>
        <h3 className="text-black text-sm font-semibold mt-2">{title}</h3>
        <p className="text-gray-700 mt-2 text-xs">{description}</p>
        <div className="flex justify-end mt-4 items-center space-x-2">
          <span className="text-red-500 text-xs">Lire l'article</span>
          <FaChevronRight className="text-red-500 text-xs" />
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
