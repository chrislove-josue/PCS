// src/pages/new/NewsDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articlesData } from '../../components/DataFront';
const NewsDetail = () => {
  const { id } = useParams();

  // Rechercher l'article par ID (attention, id est une string donc on convertit)
  const article = articlesData.find(a => a.id === parseInt(id));

  // Si article non trouvé
  if (!article) {
    return (
      <div className="p-10 text-white">
        <Link to="/news" className="text-orange-500 underline mt-4 inline-block">← Retour aux actualités</Link>
      </div>
    );
  }

  return (
    <div className="p-10 text-white max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-sm text-gray-400 mb-6">{article.date}</p>
      <img src={article.imageUrl} alt={article.title} className="mb-6 rounded-lg w-full" />
      <p className="text-lg leading-relaxed">{article.description}</p>

      <Link to="/news" className="text-orange-500 underline mt-10 inline-block">← Retour aux actualités</Link>
    </div>
  );
};

export default NewsDetail;
