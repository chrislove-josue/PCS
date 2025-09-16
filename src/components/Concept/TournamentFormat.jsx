import React from "react";
import target from "../../assets/target.png";
import coach from "../../assets/coach.png";
import { Link } from "react-router-dom";

const TournamentFormat = () => {
  const rules = [
    {
      title: "Durée du Match",
      description: `- Un match est composé de trois périodes de 20 minutes chacune.
- Il y a une pause de 5 minutes entre chaque période.
- Chaque équipe commence avec le même nombre de joueurs, y compris un gardien.
- Une équipe doit avoir un effectif minimum de 8 joueurs et un maximum de 24 joueurs.`,
    },
    {
      title: "Remplacements",
      description: `- Chaque équipe est autorisée à effectuer 5 remplacements pendant le match.
- Aucun changement n’est possible durant le 3ème tri-temps.
- Les remplacements peuvent être refusés à tout moment, avec l’accord de l’arbitre.`,
    },
    {
      title: "Fautes et Comportement",
      description: `- Les règles standards concernant les fautes, cartons jaunes et rouges s’appliquent.
- Les joueurs doivent respecter l’arbitre et les sanctions en cas de faute.`,
    },
    {
      title: "Hors-Jeu",
      description: `- La règle du hors-jeu s’applique comme dans le football traditionnel.`,
    },
  ];

  const FormatTournoi = [
    {
      title: "Phase Départementale",
      description:
        "Toutes les équipes inscrites dans chaque département s'affrontent pour se qualifier à la phase régionale. Les matelas sont organisés selon le format officiel PCS ; poules puis éliminations directes.",
        tournoi: "1ère phase",
    },
    {
      title: "Phase Régionale",
      description:
        "Les équipes qualifiées de chaque département de la région participent à cette étape. Les matelas se déroulent en poules, suivis de demi-finales et finale régionale, pour désigner les champions régionaux.",
        tournoi: "2ème phase",
    },
    {
      title: "Phase Nationale",
      description:
        "Tous les champions régionaux s'affrontent dans le tournoi final pour désigner le champion national PCS. La compétition se joue en élimination directe, avec finale nationale.",
        tournoi: "3ème phase",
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
      >
        {" "}
        {/* Titre */}
        <div className="max-w-6xl mx-auto mb-10 text-center">
          <h2 className="mb-6 text-2xl font-bold text-white uppercase title md:text-5xl">
            Format du Tournoi
          </h2>
        </div>
        {/* Grille responsive */}
        <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3 title">
          {FormatTournoi.map((phase, index) => (
            <div
              key={index}
              className="relative bg-transparent border-2 border-orange-500 rounded-lg p-2 min-h-[4rem] flex flex-col justify-between items-start shadow-md"
            >
              {/* Icone */}
              <img
                src={target}
                alt="target Icon"
                className="absolute w-6 h-6 top-4 left-4"
                style={{ filter: "brightness(0) invert(1)" }}
              />
  className="px-6 py-12 pb-36 bg-gradient-to-r from-black to-[#361102]" 
  // style={{
  //   background: 'linear-gradient(to right, black, #7c2d12, black)', 
  // }}
>  {/* Titre */}
  <div className="max-w-7xl mx-auto mb-10 text-center">
    <h2 className="mb-6 text-2xl font-bold text-white uppercase title md:text-5xl">
      Format du Tournoi
    </h2>
  </div>

  {/* Grille responsive */}
  <div className="grid max-w-6xl grid-cols-1 gap-6 mx-auto sm:grid-cols-2 md:grid-cols-3 title">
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

              {/* Contenu */}
              <div className="mt-8 p-2">
                {/* Titre */}
                <h3 className="text-2xl lg:text-3xl font-semibold text-orange-600 mb-4">
                  {phase.title}
                </h3>

                {/* Description */}
                <p className="text-white text-[15px] opacity-80 subtitle">
                  {phase.description}
                </p>
              </div>

              {/* Indicateur de phase en bas à droite */}
              <div className="self-start pl-2 text-orange-600 font-bold text-[15px] subtitle">
                {phase.tournoi}
              </div>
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

            <p className="mb-1 font-serif text-orange-500">
              Golden Goal en Prolongation
            </p>
            <p className="mb-4 text-sm text-white md:text-lg">
              En cas d’égalité après les tri-temps, une période de prolongation
              avec un but en or détermine le vainqueur.
            </p>

            <Link
              to="/joinpcsteam"
              className="inline-block px-5 py-2 mb-6 text-sm font-bold text-white transition bg-orange-500 rounded hover:bg-orange-600"
            >
              J’inscris mon équipe
            </Link>
            <div className="min-h-[500px]">
              {/* Conteneur image + grille */}
              <div className="flex flex-col gap-6 lg:flex-row items-stretch">
                {/* Image à droite (grâce à order-1 en lg) */}
                <div className="flex order-none w-full lg:w-1/3 lg:order-1 ">
                  <img
                    src={coach}
                    alt="coach"
                    className="object-cover w-full rounded-lg shadow-lg"
                  />
                </div>

                {/* Grille des règles */}
                <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-2 [grid-auto-rows:min-content] h-full">
                  {rules.map((rule, index) => (
                    <div
                      key={index}
                      className="p-5 border-2 border-orange-600 rounded-lg"
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <img
                          src={target}
                          alt=""
                          className="w-6 h-6"
                          style={{ filter: "brightness(0) invert(1)" }}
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
        </div>
      </section>
    </>
  );
};

export default TournamentFormat;
