import React from "react";

const ContentComponent = ({ matchData, worldImage, category }) => {
  const filteredMatches = matchData.filter(
    (match) => match.category === category
  );

  return (
    <div
      className="container flex items-center min-h-screen mx-auto text-white lg:h-auto"
      style={{ backgroundImage: "url(/assets/images/public/conceptimg.png)" ,
        background: "linear-gradient(90deg, #FF4500 -50%, #292420 40%,  #1E3A8A 100%)"
     
      }}
      // style={{
      //   background: "linear-gradient(90deg, #FF4500 -50%, #292420 40%, #292420 100%)",
      // }} 
    >
      {/* Version Mobile (masquée sur grand écran) */}
      <div className="w-full mt-4 lg:hidden">
        {/* Ajout de div avec opacité */}
        <div className="opacity-40" 
         style={{
          background: "linear-gradient(to right ,  transparent 7%,  transparent 7%, #1E3A8A 100%)",
        }} >
          {/* En-tête */}
          <div className="flex items-center mb-6 ">
            <img
              src={worldImage}
              alt="World Icon"
              className="w-6 h-6 mr-4 rounded-full"
            />
            <h1 className="text-lg font-semibold">
              {filteredMatches.length > 0
                ? filteredMatches[0].competition
                : "Aucun match trouvé"}
            </h1>
          </div>

          {/* Sous-en-tête */}
          <div className="flex items-center justify-between pb-2 mb-4 border-b border-b-white-600 border-b-gray-400">
            <span className="text-sm text-gray-400">
              {filteredMatches.length > 0
                ? filteredMatches[0].matchday // Affiche la journée (ex: "12ème journée")
                : "Aucune journée"}
            </span>
            <span className="text-sm text-gray-400">Stade</span>{" "}
            {/* Texte "Stade" à droite */}
          </div>

          {/* Liste des matchs */}
          <div className="w-full mt-12 space-y-0 ">
            {filteredMatches.map((match, index) => {
              const bgColor =
                index % 2 === 0
                  ? "bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5 lg:bg-gradient-to-r lg:from-[#FF4500]/20 lg:via-[#FF4500]/5 lg:to-transparent"
                  : "bg-transparent";

              return (
                <div
                  key={match.id}
                  className={`${bgColor} p-4 flex flex-col lg:flex-row items-center justify-between rounded gap-6`}
                  style={{ marginBottom: "1rem" }}
                >
                  {/* Heure */}
                  <div className="mb-4 lg:mb-0">
                    <span className="p-2 text-sm text-center text-white rounded-lg w-14 bg-white/10">
                      {match.time}
                    </span>
                  </div>

                  {/* Équipes et Score */}
                  <div className="flex items-center justify-between gap-4 name lg:flex-row lg:gap-32">
                    {/* Équipe à domicile */}
                    <div className="flex items-center gap-2">
                      <img
                        src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                        alt={match.homeTeam.name}
                        className="object-cover w-6 h-6 overflow-hidden rounded-full shadow-sm"
                      />
                      <span className="text-sm md:text-base">
                        {match.homeTeam.name}
                      </span>
                    </div>

                    {/* Score */}
                    <div className="flex items-center justify-center">
                      <div className="bg-[#FF4500]/15 px-3 py-1 rounded-[40px] text-sm text-[#FF4500]">
                        {match.homeTeam.score} - {match.awayTeam.score}
                      </div>
                    </div>

                    {/* Équipe à l'extérieur */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm md:text-base">
                        {match.awayTeam.name}
                      </span>
                      <img
                        src={`https://flagcdn.com/24x18/${match.awayTeam.flag}.png`}
                        alt={match.awayTeam.name}
                        className="object-cover w-6 h-6 overflow-hidden rounded-full shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Stade */}
                  <div className="text-sm text-gray-400">{match.venue}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Version Desktop (masquée sur mobi */}
      <div className="hidden w-full lg:block">
        {/* Ajout de div avec opacité */}
        <div className="opacity-70"
      
        >
          {/* En-tête */}
          <div className="flex items-center mb-6 ">
            <img
              src={worldImage}
              alt="World Icon"
              className="w-6 h-6 mr-4 rounded-full"
            />
            <h1 className="text-lg font-semibold">
              {filteredMatches.length > 0
                ? filteredMatches[0].competition
                : "Aucun match trouvé"}
            </h1>
          </div>

          {/* Sous-en-tête */}
          <div className="flex gap-x-[640px] items-center mb-4 pb-2 border-b-white-600 border-b border-b-gray-400">
            <span className="text-sm text-gray-400">
              {filteredMatches.length > 0
                ? filteredMatches[0].matchday // Affiche la journée (ex: "12ème journée")
                : "Aucune journée"}
            </span>
            <span className="text-sm text-gray-400">Stade</span>{" "}
            {/* Texte "Stade" à droite */}
          </div>

          {/* Tableau des matchs */}
          <table className="w-full mt-12">
            <tbody>
              {filteredMatches.map((match, index) => {
                const bgColor =
                  index % 2 === 0
                    ? "bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5"
                    : "bg-transparent";

                return (
                  <tr key={match.id} className={`${bgColor} rounded`}>
                    {/* Heure */}
                    <td className="px-4 py-4">
                      <span className="p-2 text-sm text-center text-white rounded-lg w-14 bg-white/10">
                        {match.time}
                      </span>
                    </td>

                    {/* Équipe à domicile */}
                    <td className="flex items-center gap-2 px-4 py-4">
                      <img
                        src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                        alt={match.homeTeam.name}
                        className="object-cover w-6 h-6 overflow-hidden rounded-full shadow-sm"
                      />
                      <span className="text-sm md:text-base">
                        {match.homeTeam.name}
                      </span>
                    </td>

                    {/* Score */}
                    <td className="py-6 mx-2 text-center">
                      {/* Modifie ici pour ajuster le score vers la gauche */}
                      <div className="bg-[#FF4500]/15 px-3 py-1 rounded-[40px] text-sm text-[#FF4500]">
                        {match.homeTeam.score} - {match.awayTeam.score}
                      </div>
                    </td>

                    {/* Équipe à l'extérieur */}
                    <td className="flex items-center gap-2 px-4 py-4">
                      <span className="text-sm md:text-base">
                        {match.awayTeam.name}
                      </span>
                      <img
                        src={`https://flagcdn.com/24x18/${match.awayTeam.flag}.png`}
                        alt={match.awayTeam.name}
                        className="object-cover w-6 h-6 overflow-hidden rounded-full shadow-sm"
                      />
                    </td>

                    {/* Stade */}
                    <td className="px-4 py-4 text-sm text-gray-400">
                      {match.venue}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ContentComponent;