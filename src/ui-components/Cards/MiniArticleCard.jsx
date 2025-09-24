import React from "react";
import { Link } from "react-router-dom";

const MiniArticleCard = ({ article }) => {
  return (
    <div className="flex items-start pb-2 space-x-4 border-b border-gray-100">
      {/* Image cliquable */}
      <Link to={`/news/${article.id}`}>
        <img
          src={article.imageUrl}
          alt={article.title}
          className="object-cover w-16 h-16 transition rounded hover:opacity-80"
        />
      </Link>

      <div>
        {/* Titre cliquable */}
        <Link to={`/news/${article.id}`}>
          <h4 className="mb-2 text-xs transition hover:text-orange-500">
            {article.title}
          </h4>
        </Link>
        <p className="text-[10px] text-gray-400 mt-2">il y a 12 heures</p>
      </div>
    </div>
  );
};

export default MiniArticleCard;
