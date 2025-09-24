import React from "react";

const MiniArticleCard = ({ article }) => {
  return (
    <div className="flex items-start space-x-4 bordt1er-b border-gray-100 mt-1">
      <img src={article.imageUrl} alt={article.title} className="w-16 h-16 object-cover rounded" />
      <div>
        <h4 className="text-xs mb-2">{article.title}</h4>
        <p className="text-[10px] text-gray-400 mt-2">il y a 12 heures</p>
      </div>
    </div>
  );
};

export default MiniArticleCard;
