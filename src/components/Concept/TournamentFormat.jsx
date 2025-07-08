import React from 'react';
import target from '../../assets/target.png';
import coach from '../../assets/coach.png';
import { Link } from 'react-router-dom';

const TournamentFormat = () => {
  const rules = [
    {
      title: 'Durée du Match',
      description: `- Un match est composé de trois périodes de 20 minutes chacune.
- Il y a une pause de 5 minutes entre chaque période.
- Chaque équipe commence avec le même nombre de joueurs, y compris un gardien.
- Une équipe doit avoir un effectif minimum de 8 joueurs et un maximum de 24 joueurs.`,
    },
    {
      title: 'Remplacements',
      description: `- Chaque équipe est autorisée à effectuer 5 remplacements pendant le match.
- Aucun changement n’est possible durant le 3ème tri-temps.
- Les remplacements peuvent être refusés à tout moment, avec l’accord de l’arbitre.`,
    },
    {
      title: 'Fautes et Comportement',
      description: `- Les règles standards concernant les fautes, cartons jaunes et rouges s’appliquent.
- Les joueurs doivent respecter l’arbitre et les sanctions en cas de faute.`,
    },
    {
      title: 'Hors-Jeu',
      description: `- La règle du hors-jeu s’applique comme dans le football traditionnel.`,
    },
  ];

  return (
    <>
      {/* SECTION 1 - FORMAT DU TOURNOI */}
      <section className="bg-gradient-to-r from-gray-900 to-orange-900 py-12 pb-36 px-6">
  {/* Titre */}
  <div className="max-w-6xl mx-auto text-center mb-10">
    <h2 className="text-white font-bold text-2xl md:text-4xl uppercase mb-6">
      Format du Tournoi
    </h2>
  </div>

  {/* Grille responsive */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
    {["Phase Départementale", "Phase Régionale", "Phase Nationale"].map((phase, index) => (
      <div
        key={index}
        className="relative bg-gray-950 border-2 border-orange-500 rounded-lg p-8 min-h-[9rem] flex flex-col justify-end items-center shadow-md"
      >
        {/* Icone */}
        <img
          src={target}
          alt="target Icon"
          className="w-6 h-6 absolute top-4 left-4"
          style={{ filter: 'brightness(0) invert(1)' }}
        />

        {/* Texte */}
        <p className="text-white text-start text-xl md:text-2xl lg:text-3xl font-serif">{phase}</p>
      </div>
    ))}
  </div>
</section>


      {/* SECTION 2 - AVANTAGES JOUEURS / ÉQUIPES */}
      <section className="bg-gradient-to-r from-gray-900 to-orange-900 pt-24 pb-12 px-6">
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-10">
    {/* Colonne gauche */}
    <div className="flex-1">
      {/* Titre + texte + bouton */}
      <div className="border-l-4 border-orange-600 pl-4 mb-6">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold title uppercase text-gray-100">
          Avantages Pour Les Joueurs Et Les Équipes
        </h2>
      </div>

      <p className="text-orange-400 font-serif mb-1">
        Golden Goal en Prolongation
      </p>
      <p className="text-white  mb-4 text-sm md:text-lg">
        En cas d’égalité après les tri-temps, une période de prolongation avec un but en or détermine le vainqueur.
      </p>

      <Link
  to="/joinpcsteam"
  className="inline-block bg-orange-500 hover:bg-orange-600 transition text-white font-bold px-5 py-2 rounded mb-6 text-sm"
>
  J’inscris mon équipe
</Link>

      {/* Conteneur image + grille */}
      <div className="flex flex-col lg:flex-row gap-6">
      

      <div className="w-full lg:w-1/3 flex justify-center items-start lg:order-1 order-none">
          <img
            src={coach}
            alt="coach"
            className="rounded-lg shadow-lg object-cover w-full"
          />
        </div>
        {/* Grille des règles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {rules.map((rule, index) => (
            <div
              key={index}
              className="border-2 border-orange-600 rounded-lg p-5 h-full flex flex-col"
            >
              <div className="items-center gap-4 mb-3 flex">
                <img
                  src={target}
                  alt=""
                  className="w-6 h-6"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
                <h3 className="text-orange-400 mt-3 title font-semibold text-lg md:text-xl lg:text-3xl">
                  {rule.title}
                </h3>
              </div>
              <p className="text-gray-300 text-md whitespace-pre-line font-serif leading-relaxed">
                {rule.description}
              </p>
            </div>
          ))}
        </div>


      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default TournamentFormat;
