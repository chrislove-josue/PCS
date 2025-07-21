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
      <section
  className="px-6 py-12 pb-36 bg-gradient-to-r from-black to-[#361102]" 
  // style={{
  //   background: 'linear-gradient(to right, black, #7c2d12, black)', 
  // }}
>  {/* Titre */}
  <div className="max-w-6xl mx-auto mb-10 text-center">
    <h2 className="mb-6 text-2xl font-bold text-white uppercase title md:text-5xl">
      Format du Tournoi
    </h2>
  </div>

  {/* Grille responsive */}
  <div className="grid max-w-5xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3 title">
    {["Phase Départementale", "Phase Régionale", "Phase Nationale"].map((phase, index) => (
      <div
        key={index}
        className="relative bg-transparent border-2 border-orange-500 rounded-lg p-8 min-h-[9rem] flex flex-col justify-end items-center shadow-md"
      >
        {/* Icone */}
        <img
          src={target}
          alt="target Icon"
          className="absolute w-6 h-6 top-4 left-4"
          style={{ filter: 'brightness(0) invert(1)' }}
        />

        {/* Texte */}
        <p className="text-4xl font-semibold text-white text-start">{phase}</p>
      </div>
    ))}
  </div>
</section>


      {/* SECTION 2 - AVANTAGES JOUEURS / ÉQUIPES */}
      <section className="px-6 pt-24 pb-12 bg-gradient-to-r from-black to-[#361102]">
  <div className="flex flex-col items-start max-w-6xl gap-10 mx-auto lg:flex-row">
    {/* Colonne gauche */}
    <div className="flex-1">
      {/* Titre + texte + bouton */}
      <div className="pl-4 mb-6 border-l-4 border-orange-600">
        <h2 className="text-2xl font-bold text-gray-100 uppercase md:text-3xl lg:text-4xl title">
          Avantages Pour Les Joueurs Et Les Équipes
        </h2>
      </div>

      <p className="mb-1 font-serif text-orange-400">
        Golden Goal en Prolongation
      </p>
      <p className="mb-4 text-sm text-white md:text-lg">
        En cas d’égalité après les tri-temps, une période de prolongation avec un but en or détermine le vainqueur.
      </p>

      <Link
  to="/joinpcsteam"
  className="inline-block px-5 py-2 mb-6 text-sm font-bold text-white transition bg-orange-500 rounded hover:bg-orange-600"
>
  J’inscris mon équipe
</Link>

      {/* Conteneur image + grille */}
      <div className="flex flex-col gap-6 lg:flex-row">
      

      <div className="flex items-start justify-center order-none w-full lg:w-1/3 lg:order-1">
          <img
            src={coach}
            alt="coach"
            className="object-cover w-full rounded-lg shadow-lg"
          />
        </div>
        {/* Grille des règles */}
        <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-2">
          {rules.map((rule, index) => (
            <div
              key={index}
              className="flex flex-col h-full p-5 border-2 border-orange-600 rounded-lg"
            >
              <div className="flex items-center gap-4 mb-3">
                <img
                  src={target}
                  alt=""
                  className="w-6 h-6"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
                <h3 className="mt-3 text-lg font-semibold text-orange-400 title md:text-xl lg:text-3xl">
                  {rule.title}
                </h3>
              </div>
              <p className="font-serif leading-relaxed text-gray-300 whitespace-pre-line text-md">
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
