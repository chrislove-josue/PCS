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
    <section className="bg-black text-white p-8">
      <div className="mx-auto max-w-6xl">

        {/* Titre et description */}
        <h1 className="text-3xl font-bold uppercase mb-2">
          Actualités sur la compétition Premier Class Soccer
        </h1>
       <p className="text-sm text-gray-300 mb-10">
  Soyez au cœur de l'actualité en temps réel. Découvrez chaque jour les informations essentielles, les analyses approfondies et les reportages exclusifs sur les événements qui façonnent notre monde. Soyez au cœur de l'actualité en temps réel. Soyez au cœur de l'actualité en temps réel.
</p>


        {/* Onglets de filtre */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 border-b border-gray-600 mb-8">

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
<div className="grid grid-cols-1 lg:grid-cols-6 gap-10">
  {/* Colonne gauche : articles larges */}
  <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-6">
    {filteredArticles.slice(0, 4).map(article => (
      <LargeArticleCard key={article.id} article={article} />
    ))}
  </div>

  {/* Colonne droite : mini articles */}
  <div className="lg:col-span-2 space-y-6">
    <h2 className="text-orange-500 font-bold text-md">Actualités</h2>
    <h3 className="text-white font-semibold text-lg">Publications</h3>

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
