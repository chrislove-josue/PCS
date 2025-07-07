import React, { useState, useEffect } from "react";
import SearchBar from "../../ui-components/SearchBar.jsx";
// import NewsComponent from "../home/NewsComponent.jsx";
import ArticleCard from "../../ui-components/Cards/ArticleCard.jsx";
import { articlesData } from "../DataFront.js";

const NewsContentComponent = ({ title, category }) => {
  // Utilisation de useState pour gérer les articles filtrés
  const [filteredArticles, setFilteredArticles] = useState([]);

  useEffect(() => {
    // Filtrer les articles en fonction de la catégorie passée en prop
    const articlesToDisplay = category
      ? articlesData.filter(article => article.category === category)
      : articlesData;

    setFilteredArticles(articlesToDisplay);
  }, [category]);  // Effectue le filtrage chaque fois que la catégorie change

  
  return (
    <div>
      <section className="bg-gray-800 text-white p-5 sm:p-12 container mx-auto">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 mb-6 w-full gap-y-6 sm:gap-y-0">
          {/* Côté gauche - Titre */}
          <div className="flex justify-start items-center ml-4 sm:ml-0  ">
            <h1 className="text-[21px] sm:text-4xl font-bold uppercase title">{title}</h1>
          </div>

          {/* Côté droit - Barre de recherche */}
          <div className="flex sm:justify-end items-center ml-14 sm:ml-0 ">
            <SearchBar />
          </div>
        </div>


        <div>
          {/* Afficher les articles en fonction de la catégorie */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredArticles.slice(0, 8).map((article) => (
              <ArticleCard
                key={article.id}
                imageUrl={article.imageUrl}
                date={article.date}
                title={article.title}
                description={article.description}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsContentComponent;
