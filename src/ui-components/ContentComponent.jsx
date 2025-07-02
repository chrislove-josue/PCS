import React from "react";

const ContentComponent = ({ matchData, worldImage, category }) => {
  const filteredMatches = matchData.filter(
    (match) => match.category === category
  );

  return (
    <div
      className="text-white min-h-screen px-8 flex items-center lg:h-auto container mx-auto"
      style={{ backgroundImage: "url(/assets/images/public/conceptimg.png)" ,
        background: "linear-gradient(90deg, #FF4500 -50%, #292420 40%,  #1E3A8A 100%)"
     
      }}
      // style={{
      //   background: "linear-gradient(90deg, #FF4500 -50%, #292420 40%, #292420 100%)",
      // }} 
    >
      {/* Version Mobile (masquée sur grand écran) */}
      <div className="w-full lg:hidden mt-4">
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
              className="w-6 h-6 rounded-full mr-4"
            />
            <h1 className="text-lg font-semibold">
              {filteredMatches.length > 0
                ? filteredMatches[0].competition
                : "Aucun match trouvé"}
            </h1>
          </div>

          {/* Sous-en-tête */}
          <div className="flex justify-between items-center mb-4 pb-2 border-b-white-600 border-b border-b-gray-400">
            <span className="text-sm text-gray-400">
              {filteredMatches.length > 0
                ? filteredMatches[0].matchday // Affiche la journée (ex: "12ème journée")
                : "Aucune journée"}
            </span>
            <span className="text-sm text-gray-400">Stade</span>{" "}
            {/* Texte "Stade" à droite */}
          </div>

          {/* Liste des matchs */}
          <div className="space-y-0 w-full mt-12 ">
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
                    <span className="text-sm text-white w-14 bg-white/10 text-center rounded-lg p-2">
                      {match.time}
                    </span>
                  </div>

                  {/* Équipes et Score */}
                  <div className="name flex lg:flex-row items-center justify-between gap-4 lg:gap-32">
                    {/* Équipe à domicile */}
                    <div className="flex items-center gap-2">
                      <img
                        src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                        alt={match.homeTeam.name}
                        className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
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
                        className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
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
      <div className="w-full hidden lg:block">
        {/* Ajout de div avec opacité */}
        <div className="opacity-70"
      
        >
          {/* En-tête */}
          <div className="flex items-center mb-6 ">
            <img
              src={worldImage}
              alt="World Icon"
              className="w-6 h-6 rounded-full mr-4"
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
                    <td className="py-4 px-4">
                      <span className="text-sm text-white w-14 bg-white/10 text-center rounded-lg p-2">
                        {match.time}
                      </span>
                    </td>

                    {/* Équipe à domicile */}
                    <td className="py-4 px-4 flex items-center gap-2">
                      <img
                        src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                        alt={match.homeTeam.name}
                        className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
                      />
                      <span className="text-sm md:text-base">
                        {match.homeTeam.name}
                      </span>
                    </td>

                    {/* Score */}
                    <td className="mx-2 py-6 text-center">
                      {/* Modifie ici pour ajuster le score vers la gauche */}
                      <div className="bg-[#FF4500]/15 px-3 py-1 rounded-[40px] text-sm text-[#FF4500]">
                        {match.homeTeam.score} - {match.awayTeam.score}
                      </div>
                    </td>

                    {/* Équipe à l'extérieur */}
                    <td className="py-4 px-4 flex items-center gap-2">
                      <span className="text-sm md:text-base">
                        {match.awayTeam.name}
                      </span>
                      <img
                        src={`https://flagcdn.com/24x18/${match.awayTeam.flag}.png`}
                        alt={match.awayTeam.name}
                        className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
                      />
                    </td>

                    {/* Stade */}
                    <td className="py-4 px-4 text-sm text-gray-400">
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