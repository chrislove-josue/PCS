// src/pages/new/NewsDetail.js
import React from 'react';
import { useParams } from 'react-router-dom';

const NewsDetail = () => {
  const { id } = useParams(); // Pour récupérer l'ID de l'actualité

  return (
    <div>
      <h1>Détails de l'actualité {id}</h1>
      {/* Logique pour afficher les détails de l'actualité */}
    </div>
  );
};

export default NewsDetail;
