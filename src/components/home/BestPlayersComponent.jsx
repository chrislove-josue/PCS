import React, { useState } from "react";

const players = [
  {
    name: "Lamine Yamal",
    image: "/assets/images/lamine.svg",
    position: "Ailier droit",
    number: 27,
    franchise: "Espagne",
    team: "Barcelone FC",
  },
  {
    name: "Cristiano Ronaldo",
    image: "/assets/images/benzema.svg",
    position: "Ailier droit",
    number: 7,
    franchise: "Portugal",
    team: "Juventus",
  },
  {
    name: "Kylian Mbappé",
    image: "/assets/images/mbappe.svg",
    position: "Attaquant - Avant-centre",
    number: 9,
    franchise: "Paris - France",
    team: "Marseille",
  },
  {
    name: "Achraf Hakimi",
    image: "/assets/images/hakimi.svg",
    position: "Latéral droit",
    number: 2,
    franchise: "Madrid - Espagne",
    team: "Paris Saint Germain",
  },
  {
    name: "Lionel Messi",
    image: "/assets/images/messi.svg",
    position: "Attaquant",
    number: 10,
    franchise: "Rosario - Argentine",
    team: "Miami ",
  },
  {
    name: "Jude Bellingham",
    image: "/assets/images/jude.svg",
    position: "Milieu offensif",
    number: 22,
    franchise: "Angleterre",
    team: "Real Madrid",
  },
  {
    name: "Vinicius Jr",
    image: "/assets/images/ronaldo.svg",
    position: "Ailier gauche",
    number: 11,
    franchise: "Brésil",
    team: "Real Madrid",
  },
  {
    name: "Erling Haaland",
    image: "/assets/images/thibaut.svg",
    position: "Avant-centre",
    number: 9,
    franchise: "Norvège",
    team: "Manchester City",
  },
];

const BestPlayersComponent = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="w-full mx-auto max-w-7xl lg:px-20 md:px-10 title my-20 px-4 md:py-20 overflow-hidden">

      {/* Titre */}
      <div className="flex items-center mb-8">
        <div className="w-2 h-12 bg-orange-500 mr-6"></div>
        <h2 className="text-2xl md:text-4xl font-serif">Meilleurs Joueurs</h2>
      </div>

      {/* Liste scrollable */}
      <div className="overflow-x-scroll scrollbar-hide px-4 py-6 max-w-[1150px] mx-auto">
  <div className="flex gap-6 w-max">

          {players.map((player, index) => (
            <div
              key={index}
              className="relative w-[270px] overflow-hidden rounded-lg shadow-lg group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={player.image}
                alt={player.name}
                className="w-full h-[400px] object-cover"
              />

              {/* Détails en survol */}
              <div
                className={`absolute bottom-0 left-0 right-0 text-white px-4 py-3 transition-all duration-500 
                bg-gradient-to-r from-[#ff4500] to-[#992900]
                ${hoveredIndex === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                  }`}
              >
                <h3 className="font-bold text-2xl md:text-3xl  text-black">{player.name}</h3>
                <p className="space-y-1">
                  <span className="text-black">Poste :</span>{" "}
                  <span className="text-white">{player.position}</span>
                  <br /> 
                  <span className="text-black">équipe :</span>{" "}
                  <span className="text-white">{player.team}</span>
                  <br />
                  <span className="text-black">Numéro de maillot :</span>{" "}
                  <span className="text-white">#{player.number}</span>
                  <br />
                  <span className="text-black">Franchise :</span>{" "}
                  <span className="text-white">{player.franchise}</span>
                  <br />
                
                </p>

              </div>

              {/* Nom affiché en bas si non survolé */}
              <div
                className={`absolute bottom-0 left-0 right-0 text-2xl md:text-3xl text-black px-4 py-2 font-bold text-center transition-opacity duration-500 
                bg-gradient-to-r from-[#ff4500] to-[#992900]
                ${hoveredIndex === index ? "opacity-0" : "opacity-100"}`}
              >
                {player.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestPlayersComponent;
