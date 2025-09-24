import React, { useState, useEffect } from "react";
import LargeArticleCard from "../../ui-components/Cards/LargeArticleCard";
import MiniArticleCard from "../../ui-components/Cards/MiniArticleCard";
import { articlesData } from "../DataFront.js";

const NewsContentComponent = () => {
  const [selectedCategory, setSelectedCategory] = useState("Football");
  const [filteredArticles, setFilteredArticles] = useState([]);

  useEffect(() => {
    const filtered = articlesData.filter(article => article.category === selectedCategory);
    setFilteredArticles(filtered);
  }, [selectedCategory]);

  return (
    <section className="p-8 pb-16 text-white bg-black lg:pb-32">
      <div className="max-w-6xl mx-auto">

        {/* Titre et description */}
        <h1 className="mb-2 text-3xl font-bold uppercase">
          Actualités sur la compétition Premier Class Soccer
        </h1>
       <p className="mb-10 text-sm text-gray-300">
  Soyez au cœur de l'actualité en temps réel. Découvrez chaque jour les informations essentielles, les analyses approfondies et les reportages exclusifs sur les événements qui façonnent notre monde. Soyez au cœur de l'actualité en temps réel. Soyez au cœur de l'actualité en temps réel.
</p>


        {/* Onglets de filtre */}
        <div className="flex flex-col mb-8 space-y-2 border-b border-gray-600 sm:flex-row sm:space-y-0 sm:space-x-6">

          <button
            onClick={() => setSelectedCategory("Football")}
            className={`pb-2 ${selectedCategory === "Football" ? "border-b-2 border-orange-500 text-white font-semibold" : "text-gray-400"}`}
          >
            Actualités sur la compétition PCS
          </button>
          <button
            onClick={() => setSelectedCategory("Générale")}
            className={`pb-2 ${selectedCategory === "Générale" ? "border-b-2 border-orange-500 text-white font-semibold" : "text-gray-400"}`}
          >
            Actualité générale
          </button>
        </div>

        {/* Grille principale */}
        {/* Grille principale */}
<div className="grid grid-cols-1 gap-10 lg:grid-cols-6">
  {/* Colonne gauche : articles larges */}
  <div className="grid grid-cols-1 gap-6 lg:col-span-4 md:grid-cols-2">
    {filteredArticles.slice(0, 4).map(article => (
      <LargeArticleCard key={article.id} article={article} />
    ))}
  </div>

  {/* Colonne droite : mini articles */}
  <div className="space-y-6 lg:col-span-2">
    <h2 className="font-bold text-orange-500 text-md">Actualités</h2>
    <h3 className="text-lg font-semibold text-white">Publications</h3>

    {filteredArticles.slice(4, 10).map(article => (
      <MiniArticleCard key={article.id} article={article} />
    ))}
  </div>
</div>

      </div>
    </section>
  );
};

export default NewsContentComponent;
