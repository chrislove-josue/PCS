// src/components/News/NewsContentComponent.jsx
import React, { useState, useEffect } from "react"; // Importe React avec les hooks useState et useEffect pour gérer l'état et les effets secondaires
import { articlesData, imageData } from "../DataFront.js"; // Importe les données des articles et des images depuis DataFront.js

const NewsContentComponent = ({ title, category }) => {
  // Utilisation de useState pour gérer les articles filtrés
  const [filteredArticles, setFilteredArticles] = useState([]); // Crée un état pour stocker les articles filtrés, initialement vide
  const [activeTab, setActiveTab] = useState("PCS"); // État pour gérer l'onglet actif ("PCS" ou "General")

  useEffect(() => {
    // Filtrer les articles en fonction de la catégorie passée en prop
    // Si une catégorie est spécifiée, filtre les articles correspondant à cette catégorie, sinon utilise tous les articles
    const articlesToDisplay = category
      ? articlesData.filter((article) => article.category === category)
      : articlesData;
    setFilteredArticles(articlesToDisplay); // Met à jour l'état avec les articles filtrés
  }, [category]);

  // Sélectionner les 8 premiers articles pour correspondre à la maquette (4 rangées x 2 colonnes)
  const displayedArticles = filteredArticles.slice(0, 8); // Limite la liste à 8 articles pour correspondre à la structure de 4 rangées avec 2 images chacune

  const handleTabClick = (tab) => {
    setActiveTab(tab); // Change l'onglet actif au clic
  };

  return (
    <div> {/* Conteneur principal pour encapsuler toute la section */}
      <section className="bg-black text-white p-4 container mx-auto">
        {/* Section principale avec fond noir, texte blanc, padding et centrée grâce à la classe container */}
        <div className="mb-4"> {/* Div pour l'en-tête avec un espace en bas */}
          <h1 className="text-3xl font-bold">{title}</h1> {/* Utilise la prop title dynamiquement */}
          <p className="mb-4">
            Soyez au cœur de l’actualité en temps réel. Découvrez chaque jour les informations essentielles, les analyses approfondies et les reportages exclusifs sur les événements qui façonnent notre monde.
          </p> {/* Résumé exact de la maquette */}
          <div className="flex space-x-4 mb-4"> {/* Conteneur flex pour les boutons avec espacement horizontal */}
            <button
              className={`px-4 py-2 rounded ${activeTab === "PCS" ? "bg-orange-500 text-white" : "text-white"}`}
              onClick={() => handleTabClick("PCS")}
            >
              Actualités sur la compétition PCS
            </button> {/* Bouton clicable pour PCS, actif avec fond orange */}
            <button
              className={`px-4 py-2 rounded ${activeTab === "General" ? "bg-orange-500 text-white" : "text-white"}`}
              onClick={() => handleTabClick("General")}
            >
              Actualité générale
            </button> {/* Bouton clicable pour Général, actif avec fond orange */}
          </div>
        </div>
        <hr className="border-t-2 border-gray-500 w-full" /> {/* Long trait horizontal après l'en-tête */}
        <div className="grid grid-cols-3 gap-4"> {/* Grille avec 3 colonnes et espacement entre les éléments */}
          {/* Première rangée */}
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[0]?.imageUrl || "/assets/images/public/christiano_red.jpeg"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[1]?.imageUrl || "/assets/images/public/french_mr.jpg"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div className="bg-black p-4 flex items-start">
            <img
              src={imageData[0]?.url || "/assets/images/public/fifa.svg"}
              alt={imageData[0]?.title || "FIFA"}
              className="w-16 h-16 mr-4"
            />
            <div>
              <div className="space-y-2">
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deuxième rangée */}
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[2]?.imageUrl || "/assets/images/public/kids_playing.png"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[3]?.imageUrl || "/assets/images/public/kids_playing.png"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div className="bg-black p-4 flex items-start">
            <img
              src={imageData[1]?.url || "/assets/images/public/eurosport.svg"}
              alt={imageData[1]?.title || "Eurosport"}
              className="w-16 h-16 mr-4"
            />
            <div>
              <div className="space-y-2">
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
              </div>
            </div>
          </div>

          {/* Troisième rangée */}
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[4]?.imageUrl || "/assets/images/public/brazilian_man.jpg"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[5]?.imageUrl || "/assets/images/public/french_mr.jpg"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div className="bg-black p-4 flex items-start">
            <img
              src={imageData[2]?.url || "/assets/images/public/fifa.svg"}
              alt={imageData[2]?.title || "FIFA"}
              className="w-16 h-16 mr-4"
            />
            <div>
              <div className="space-y-2">
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quatrième rangée */}
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[6]?.imageUrl || "/assets/images/public/christiano_red.jpeg"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div>
            <CustomArticleCard
              imageUrl={displayedArticles[7]?.imageUrl || "/assets/images/public/kids_playing.png"}
              title="[(image)10 Septembre 2024 Les signes de la montée en puissance d'Arsenal en Premier League]"
            />
          </div>
          <div className="bg-black p-4 flex items-start">
            <img
              src={imageData[3]?.url || "/assets/images/public/eurosport.svg"}
              alt={imageData[3]?.title || "Eurosport"}
              className="w-16 h-16 mr-4"
            />
            <div>
              <div className="space-y-2">
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
                <div>
                  <a href="#" className="text-white">
                    PSG : Luis Enrique toujours en attente de sa sanction par la FIFA
                  </a>{" "}
                  <span className="text-gray-400">il y a 12 heures</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Composant personnalisé pour correspondre à la maquette
const CustomArticleCard = ({ imageUrl, title }) => {
  return (
    <div className="relative">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-2 bg-black text-center">
        <span className="text-white text-sm mb-2 block whitespace-normal break-words max-w-full">{title}</span> {/* Texte bien cadré avec gestion des débordements */}
        <div className="flex justify-center space-x-4 mb-2">
          <button className="bg-orange-500 text-white px-3 py-1 rounded text-sm">Voir détails</button>
          <button className="bg-orange-500 text-white px-3 py-1 rounded text-sm">S'inscrire</button>
        </div>
        <a href="#" className="text-orange-500 text-sm">Lire l'article</a>
      </div>
    </div>
  );
};

export default NewsContentComponent; // Exporte le composant pour qu'il puisse être utilisé dans d'autres parties de l'application