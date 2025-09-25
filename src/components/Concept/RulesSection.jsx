import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const RulesSection = () => {
  const [expandedCard, setExpandedCard] = useState(null);

 const cards = [
  {
    id: 1,
    title: "Premier temps (30 minutes) : Standard",
    rules: [
      "Le match commence avec les règles traditionnelles du football."
    ],
    objectives: [
      "Les équipes jouent normalement pour prendre un avantage initial."
    ],
  },
  {
    id: 2,
    title: "Deuxième temps (30 minutes) : Match à 9",
    rules: [
      "Chaque équipe sélectionne deux joueurs adverses qui ne joueront pas cette période.",
      "Le nombre de joueurs sur le terrain devient 9 contre 9."
    ],
    objectives: [
      "Créer une dynamique de jeu différente.",
      "Augmenter l’espace disponible sur le terrain.",
      "Favoriser des stratégies nouvelles, plus rapides et intenses.",
      "Rendre le match imprévisible et pousser les équipes à s’adapter rapidement."
    ],
  },
  {
    id: 3,
    title: "Troisième temps (30 minutes) : Power Play",
    rules: [
      "Chaque équipe dispose de cinq minutes de Power Play.",
      "Durant cette période, les buts comptent double."
    ],
    objectives: [
      "Offrir une phase finale stratégique et intense.",
      "Permettre aux équipes de rattraper leur retard ou de consolider leur avance.",
      "Maintenir le suspense et l’excitation jusqu’au coup de sifflet final.",
      "Garantir une expérience mémorable pour les joueurs et les spectateurs."
    ],
  }
];


  const toggleDetails = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      {/* Titre */}
      <div>
        <div className="border-l-4 border-orange-600 pl-4 mb-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold title text-gray-800">
            LES RÈGLES DE JEU DE LA COMPÉTITION PREMIER CLASS SOCCER
          </h2>
        </div>
        <p className=" text-orange-600 font-semibold text-xl md:text-2xl title pl-4 mb-6">
          Tri-Temps
        </p>
      </div>
      {/* Conteneur principal divisé en deux colonnes */}
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        {/* Image à gauche */}
        <div className="w-full lg:w-1/3 bg-gray-300 h-80 rounded-lg flex items-center justify-center">
          {/* Remplacez ceci par une balise <img> avec le chemin de votre image */}
          {/* <p className="text-black opacity-35">Image placeholder</p> */}
        </div>

        {/* Règles à droite */}
        <div className="w-full lg:w-2/3">
          {/* Cartes */}
          <div className="space-y-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-gray-50 p-4 rounded-lg border border-gray-200"
              >
                {/* Contenu de la carte */}
                <div className="flex items-center justify-between">
                  <div className="flex-1 ml-4">
                    <h3 className="text-lg md:text-2xl mb-2 lg:text-3xl title font-semibold text-orange-600">
                      {card.title}
                    </h3>
                    <div className="flex items-center justify-start">
  <p className="text-black opacity-60 text-sm">{card.subText}</p>
  {!expandedCard || expandedCard !== card.id ? (
    <p className="text-sm opacity-50 ">Règles</p>
  ) : null}
</div>

                  </div>

                  {/* Icône interactive */}
                  <button
                    onClick={() => toggleDetails(card.id)}
                    className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center focus:outline-none transition-transform duration-300"
                  >
                    <FaArrowRight
                      className={`transform transition-transform duration-300 ${
                        expandedCard === card.id ? "rotate-90" : "rotate-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Détails dépliables */}
                <div
                  className={`overflow-hidden transition-max-height duration-500 ease-in-out ml-4 text-black opacity-60 text-sm ${
                    expandedCard === card.id ? "max-h-40 pt-2" : "max-h-0"
                  }`}
                >
                  <div className="space-y-2 subtitle">
  <div>
    <p className="text-black">Règles</p>
    <ul className="list-disc list-inside opacity-70">
      {card.rules.map((rule, index) => (
        <li key={index}>{rule}</li>
      ))}
    </ul>
  </div>
  <div>
    <p className="text-black mt-2">Objectif</p>
    <ul className="list-disc list-inside opacity-70">
      {card.objectives.map((objective, index) => (
        <li key={index}>{objective}</li>
      ))}
    </ul>
  </div>
</div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RulesSection;
