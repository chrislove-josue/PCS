import React from "react";
import { Link } from "react-router-dom";

const MiniArticleCard = ({ article }) => {
  return (
    <div className="flex items-start space-x-4 border-b border-gray-100 pb-4">
      {/* Image cliquable */}
      <Link to={`/news/${article.id}`}>
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-16 h-16 object-cover rounded hover:opacity-80 transition"
        />
      </Link>

      <div>
        {/* Titre cliquable */}
        <Link to={`/news/${article.id}`}>
          <h4 className="text-xs mb-2 hover:text-orange-500 transition">
            {article.title}
          </h4>
        </Link>
        <p className="text-[10px] text-gray-400 mt-2">il y a 12 heures</p>
      </div>
    </div>
  );
};

export default MiniArticleCard;
