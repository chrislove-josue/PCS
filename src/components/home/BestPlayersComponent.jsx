import React, { useState } from "react";

const players = [
  {
    name: "Lamine Yamal",
    image: "/assets/images/lamine.svg",
    position: "Ailier droit",
    number: 27,
    birthPlace: "Espagne",
    age: 16,
    height: "180cm",
    weight: "66kg",
  },
  {
    name: "Cristiano Ronaldo",
    image: "/assets/images/benzema.svg",
    position: "Ailier droit",
    number: 7,
    birthPlace: "Portugal",
    age: 39,
    height: "187cm",
    weight: "83kg",
  },
  {
    name: "Kylian Mbappé",
    image: "/assets/images/mbappe.svg",
    position: "Attaquant - Avant-centre",
    number: 9,
    birthPlace: "Paris - France",
    age: 26,
    height: "178cm",
    weight: "73kg",
  },
  {
    name: "Achraf Hakimi",
    image: "/assets/images/hakimi.svg",
    position: "Latéral droit",
    number: 2,
    birthPlace: "Madrid - Espagne",
    age: 25,
    height: "181cm",
    weight: "73kg",
  },
  {
    name: "Lionel Messi",
    image: "/assets/images/messi.svg",
    position: "Attaquant",
    number: 10,
    birthPlace: "Rosario - Argentine",
    age: 37,
    height: "170cm",
    weight: "72kg",
  },
  {
    name: "Jude Bellingham",
    image: "/assets/images/jude.svg",
    position: "Milieu offensif",
    number: 22,
    birthPlace: "Angleterre",
    age: 21,
    height: "186cm",
    weight: "75kg",
  },
  {
    name: "Vinicius Jr",
    image: "/assets/images/ronaldo.svg",
    position: "Ailier gauche",
    number: 11,
    birthPlace: "Brésil",
    age: 24,
    height: "176cm",
    weight: "68kg",
  },
  {
    name: "Erling Haaland",
    image: "/assets/images/thibaut.svg",
    position: "Avant-centre",
    number: 9,
    birthPlace: "Norvège",
    age: 24,
    height: "194cm",
    weight: "88kg",
  },
];

const BestPlayersComponent = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="w-full container mx-auto title my-20 px-4">
      {/* Titre */}
      <div className="flex items-center mb-8">
        <div className="w-2 h-12 bg-orange-500 mr-6"></div>
        <h2 className="text-2xl md:text-4xl font-serif">Meilleurs Joueurs</h2>
      </div>

      {/* Liste scrollable */}
      <div className="overflow-x-scroll scrollbar-hide">
        <div className="flex gap-6 w-max">
          {players.map((player, index) => (
            <div
              key={index}
              className="relative min-w-[250px] md:min-w-[300px] overflow-hidden rounded-lg shadow-lg group cursor-pointer"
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
                ${
                  hoveredIndex === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
              >
                <h3 className="font-bold">{player.name}</h3>
                <p>
                  Poste : {player.position}
                  <br />
                  Numéro : #{player.number}
                  <br />
                  Lieu de naissance : {player.birthPlace}
                  <br />
                  Âge : {player.age} ans &nbsp; Taille : {player.height} &nbsp;
                  Poids : {player.weight}
                </p>
              </div>

              {/* Nom affiché en bas si non survolé */}
              <div
                className={`absolute bottom-0 left-0 right-0 text-xl md:text-2xl text-white px-4 py-2 font-bold text-center transition-opacity duration-500 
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
