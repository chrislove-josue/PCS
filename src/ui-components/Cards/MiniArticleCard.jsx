import React from "react";

const MiniArticleCard = ({ article }) => {
  return (
    <div className="flex items-start space-x-4">
      <img src={article.imageUrl} alt={article.title} className="w-16 h-16 object-cover rounded" />
      <div>
        <h4 className="text-sm font-semibold leading-tight">{article.title}</h4>
        <p className="text-xs text-gray-400">il y a 12 heures</p>
      </div>
    </div>
  );
};

export default MiniArticleCard;
