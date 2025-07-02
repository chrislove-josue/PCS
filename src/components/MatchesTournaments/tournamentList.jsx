import React from "react";
import TournamentCard from "./tournamentCard";
import { tournaments } from "../Data/DataJosue";

const TournamentList = ({ setSelectedTournament, selectedTournament, openModal }) => {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {tournaments.map((tournament, index) => (
        <TournamentCard
          key={tournament.id}
          tournament={tournament}
          isSelected={selectedTournament?.id === tournament.id}
          isDefault={index === 0} // Ajoute une prop pour le premier tournoi
          onSelect={() => {setSelectedTournament(tournament);
            openModal(tournament);
          }}
        />
      ))}
    </div>
  );
};

export default TournamentList;
