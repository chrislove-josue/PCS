import React from "react";
import { Link } from "react-router-dom";

const LargeArticleCard = ({ article }) => {
  return (
<div className="overflow-hidden bg-white rounded-md shadow-md bg-opacity-5">
  <img src={article.imageUrl} alt={article.title} className="object-cover w-full h-48" />
  
  <div className="p-4 flex flex-col justify-between h-[100px]"> {/* Ajuste la hauteur ici si besoin */}
    <div>
      <p className="text-[10px] text-[#fff] mb-2">{article.date}</p>
      <h3 className="text-sm font-medium">{article.title}</h3>
    </div>

    <Link
      to={`/news/${article.id}`}
      className="text-[#ff4500] text-[10px] flex justify-end mt-7"
    >
      Lire l'article →
    </Link>
  </div>
</div>

  );
};

export default LargeArticleCard;
