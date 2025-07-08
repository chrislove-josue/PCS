import React, { useState, useEffect } from 'react';
import Button2 from '../../ui-components/Button/Button2';
import target from '../../assets/target.png';
import { Link } from 'react-router-dom';
import RulesSection from './RulesSection';

function PcsConcept() {

  const cards = [
    { id: 1, title: "Équipe", icon: "⚽", description: "Inscrire une équipe", link: "/equipe" },
    { id: 2, title: "Joueurs", icon: "👟", description: "Inscrire un joueur", link: "/joueurs" },
    { id: 3, title: "Terrain", icon: "🏟️", description: "Référencer un terrain", link: "/terrain" },
    { id: 4, title: "Arbitre", icon: "🧑‍⚖️", description: "Devenir arbitre", link: "/arbitre" },
    { id: 5, title: "Match/Tournoi", icon: "📅", description: "Créer un tournoi", link: "/tournoi" },
    { id: 6, title: "Partenaire", icon: "🧑‍⚖️", description: "Devenir un partenaire", link: "/partenaire" },
    { id: 7, title: "Événement", icon: "📣", description: "Annoncer un événement", link: "/evenement" },
  ];

  const objectifs = [
    {
      id: 1,
      title: 'Offrir une plateforme compétitive',
      description:
        "Organiser des tournois structurés et bien gérés où les équipes et les joueurs peuvent s'affronter dans des conditions optimales.",
    },
    {
      id: 2,
      title: 'Encourager le développement des talents',
      description:
        "Permettre aux jeunes joueurs de s’exprimer, d’apprendre et de progresser grâce à un environnement encadré par des professionnels.",
    },
    {
      id: 3,
      title: 'Favoriser l\'inclusion et l\'équité',
      description:
        "Créer une ligue accessible à tous, peu importe leur origine ou leur niveau, dans un esprit de respect et de fair-play.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === objectifs.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === objectifs.length - 1 ? 0 : prevIndex + 1
      );
    }, 10000); // 10000 ms = 10 secondes

    return () => clearInterval(interval); // Nettoyage à la fin
  }, [objectifs.length]);

  return (
<section>
<section className="bg-[#3D3D3D] text-white px-4 md:px-6 lg:px-8 py-12">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Mission */}
        <div className="border border-orange-500 p-6 rounded-lg">
          <img
            src={target}
            alt="target Icon"
            className="w-10 h-10 mb-4"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
          <h3 className="text-orange-400 text-lg font-semibold uppercase mb-2">Mission</h3>
          <p className="text-base md:text-lg leading-relaxed">
            Notre mission est de révéler les talents cachés et de fournir aux joueurs amateurs les moyens de se développer
            dans leur carrière footballistique. Nous croyons que chaque joueur mérite une chance de briller, et Premier Class Soccer
            est l’endroit idéal pour faire ses preuves.
          </p>
        </div>

        {/* Objectifs avec image + carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center title">
          {/* Image Messi */}
          <img
            src="/assets/images/messi_objectif.svg"
            alt="Messi"
            className="w-full h-full object-cover rounded-lg"
          />

          {/* Carousel Objectifs */}
          <div>
            <span className="text-orange-700 bg-white px-3 py-1 rounded uppercase text-xl md:text-2xl lg:text-4xl font-serif mb-2 inline-block">
              Objectifs
            </span>

            <h2 className="text-2xl md:text-4xl lg:text-6xl font-bold uppercase mt-4">
              {objectifs[currentIndex].title}
            </h2>

            <p className="mt-4 text-base md:text-lg max-w-xl">
              {objectifs[currentIndex].description}
            </p>

            {/* bloc actions & progression */}
            <div className="flex items-center gap-4 mt-6">


              {/* points + bouton Suivant sur une seule ligne */}
              <div className="flex items-center gap-2">
                {objectifs.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-4 h-4 rounded-full transition ${currentIndex === index
                      ? 'bg-orange-600'
                      : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                    aria-label={`Objectif ${index + 1}`}
                  />
                ))}

                <button
                  onClick={handleNext}
                  className="ml-2 text-lg text-white p-1 px-3 rounded-md bg-orange-600 hover:bg-orange-800 transition duration-200"
                >
                  Suivant
                </button>
              </div>


            </div>
            {/* bouton d’inscription */}
            <Button2
              text="S'inscrire"
              className="bg-orange-500 mt-12 hover:bg-orange-600 px-6 py-2 rounded-lg text-white shadow-md transition duration-300"
            />

          </div>
        </div>

        <section className="py-16 px-4 sm:px-6 lg:px-8  text-white">
          
          <div className="border-l-4 my-6 border-orange-600 pl-4 mb-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold title">
            S'inscrire
            </h2>
          </div>

          {/* Cartes d’inscription */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-[#2e2e2e] p-6 rounded-lg shadow-md flex flex-col justify-between hover:shadow-orange-400 transition duration-300"
                style={{ borderLeft: '4px solid #FF4500' }} // Bordure uniquement à gauche
              >
                <div>
                  <div className="flex items-center mb-3">
                    <div className="text-3xl mr-3">{card.icon}</div>
                    <h4 className="font-bold text-lg">{card.title}</h4>
                  </div>
                  <p className="text-sm mb-4 text-gray-300 text-left">{card.description}</p>
                </div>
                <div className="text-left">
                  <Link to={card.link}>
                    <Button2
                      text="S'inscrire"
                      className="bg-orange-500 hover:bg-orange-600 px-4 py-2 text-sm text-white rounded-md transition duration-200"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
     
      </div>
    </section>
    <section>
        <div className="max-w-6xl mx-auto pt-10">
        <RulesSection />
        </div>
    </section>
</section>
  );
}

export default PcsConcept;
