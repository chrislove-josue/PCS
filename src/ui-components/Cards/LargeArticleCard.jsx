import React from "react";
import { Link } from "react-router-dom";

const LargeArticleCard = ({ article }) => {
  return (
    <div className="bg-gray-900 rounded-md shadow-md overflow-hidden">
      <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <p className="text-[10px]  text-[#fff] mb-2">{article.date}</p>
        <h3 className="text-sm mb-2 font-medium">{article.title}</h3>
        <Link to={`/news/${article.id}`} className="text-[#ff4500] text-[10px] flex justify-end">Lire l'article →</Link>
      </div>
    </div>
  );
};

export default LargeArticleCard;
