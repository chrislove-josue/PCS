import React from "react";
// import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
// Mapping des équipes vers leurs joueurs connus
const playersByTeam = {
    Argentina: ["Lionel Messi", "Lautaro Martinez", "Emiliano Martinez", "Angel Di Maria", "Joaquin Correa"],
    Brazil: ["Neymar Jr", "Vinicius Jr", "Casemiro", "Alisson Becker", "Richarlison"],
    France: ["Kylian Mbappe", "Karim Benzema", "Paul Pogba", "Hugo Lloris", "Antoine Griezmann"],
    Italy: ["Ciro Immobile", "Marco Verratti", "Gianluigi Donnarumma", "Lorenzo Insigne", "Leonardo Bonucci"],
    Germany: ["Thomas Muller", "Joshua Kimmich", "Manuel Neuer", "Kai Havertz", "Leon Goretzka"],
    Spain: ["Sergio Ramos", "Luka Modric", "Karim Benzema", "Toni Kroos", "Marco Asensio"],
    Portugal: ["Cristiano Ronaldo", "Bruno Fernandes", "Bernardo Silva", "Rui Patricio", "Joao Felix"],
    Netherlands: ["Virgil van Dijk", "Frenkie de Jong", "Memphis Depay", "Matthijs de Ligt", "Cody Gakpo"],
};

// Mapping des équipes vers les URLs des drapeaux (40px de large)
const flagsByTeam = {
    Argentina: "https://flagcdn.com/w40/ar.png",
    Brazil: "https://flagcdn.com/w40/br.png",
    France: "https://flagcdn.com/w40/fr.png",
    Italy: "https://flagcdn.com/w40/it.png",
    Germany: "https://flagcdn.com/w40/de.png",
    Spain: "https://flagcdn.com/w40/es.png",
    Portugal: "https://flagcdn.com/w40/pt.png",
    Netherlands: "https://flagcdn.com/w40/nl.png",
};

const EventsMatch = ({ match }) => {
    if (!match) return null;

    // Générer les buteurs avec noms aléatoires
    const generateGoals = (score, teamName) => {
        const teamPlayers = playersByTeam[teamName] || ["Joueur 1", "Joueur 2", "Joueur 3", "Joueur 4", "Joueur 5"];
        const goals = [];
        for (let i = 0; i < score; i++) {
            const player = teamPlayers[Math.floor(Math.random() * teamPlayers.length)];
            goals.push({
                player,
                minute: Math.floor(Math.random() * 90) + 1,
                teamName,
            });
        }
        return goals;
    };

    // Générer événements cartons comme avant
    const generateCards = (count, teamName) => {
        const teamPlayers = playersByTeam[teamName] || ["Joueur 1", "Joueur 2", "Joueur 3"];
        return Array.from({ length: count }, () => ({
            player: teamPlayers[Math.floor(Math.random() * teamPlayers.length)],
            minute: Math.floor(Math.random() * 90) + 1,
            teamName,
            type: Math.random() < 0.7 ? "yellow" : "red", // 🔥 Ajout du type
        }));
    };


    // Générer remplacements : chaque remplacement a un joueur sorti et un joueur entré
    const generateSubstitutions = (count, teamName) => {
        const teamPlayers = playersByTeam[teamName] || ["Joueur 1", "Joueur 2", "Joueur 3", "Joueur 4", "Joueur 5"];
        const subs = [];

        for (let i = 0; i < count; i++) {
            // Tirer 2 joueurs différents (sorti et entré)
            let playerOut, playerIn;
            do {
                playerOut = teamPlayers[Math.floor(Math.random() * teamPlayers.length)];
                playerIn = teamPlayers[Math.floor(Math.random() * teamPlayers.length)];
            } while (playerOut === playerIn);

            subs.push({
                playerOut,
                playerIn,
                minute: Math.floor(Math.random() * 90) + 1,
                teamName,
            });
        }

        return subs;
    };

    // Statistiques de match
    const generateStats = (teamAPercentage) => {
        const teamBPercentage = 100 - teamAPercentage;
        const stats = [
            { label: "POSSESSION DE BALLE", teamAValue: teamAPercentage, teamBValue: teamBPercentage },
            { label: "HORS-JEU", teamAValue: Math.floor((teamAPercentage / 100) * 10), teamBValue: Math.floor((teamBPercentage / 100) * 10) },
            { label: "CORNERS", teamAValue: Math.floor((teamAPercentage / 100) * 20), teamBValue: Math.floor((teamBPercentage / 100) * 20) },
            { label: "ATTAQUES", teamAValue: Math.floor((teamAPercentage / 100) * 30), teamBValue: Math.floor((teamBPercentage / 100) * 30) },
            { label: "TOTAL TIRS", teamAValue: Math.floor((teamAPercentage / 100) * 30), teamBValue: Math.floor((teamBPercentage / 100) * 30) },
            { label: "TIRS NON-CADRÉS", teamAValue: Math.floor((teamAPercentage / 100) * 20), teamBValue: Math.floor((teamBPercentage / 100) * 20) },
            { label: "TIRS CADRÉS", teamAValue: Math.floor((teamAPercentage / 100) * 10), teamBValue: Math.floor((teamBPercentage / 100) * 10) },
        ];
        return stats.map(stat => ({
            ...stat,
            teamAValue: Math.max(1, stat.teamAValue),
            teamBValue: Math.max(1, stat.teamBValue),
        }));
    };

    const teamAPercentage = parseInt(match.teamA.percentage, 10);

    const teamAGoals = generateGoals(match.teamA.score, match.teamA.name);
    const teamBGoals = generateGoals(match.teamB.score, match.teamB.name);
    const teamASubs = generateSubstitutions(2, match.teamA.name);
    const teamBSubs = generateSubstitutions(2, match.teamB.name);
    const teamACards = generateCards(1, match.teamA.name);
    const teamBCards = generateCards(1, match.teamB.name);
    const stats = generateStats(teamAPercentage);

    // Composant pour afficher joueur + drapeau
    const PlayerWithFlag = ({ player, teamName }) => {
        const flagUrl = flagsByTeam[teamName];
        return (
            <span className="flex items-center gap-1">
                {flagUrl && (
                    <img
                        src={flagUrl}
                        alt={`${teamName} flag`}
                        className="w-5 h-auto rounded-sm"
                        loading="lazy"
                    />
                )}
                <span>{player}</span>
            </span>
        );
    };

    // Regroupe tous les buteurs
    const allGoals = [...teamAGoals, ...teamBGoals];

    // Comptabiliser le nombre de buts par joueur
    const goalCounts = {};
    allGoals.forEach(goal => {
        const key = `${goal.player}__${goal.teamName}`;
        goalCounts[key] = (goalCounts[key] || 0) + 1;
    });

    // Chercher le joueur avec le plus de buts
    let bestScorer = null;
    let maxGoals = 0;

    Object.entries(goalCounts).forEach(([key, count]) => {
        if (count > maxGoals) {
            maxGoals = count;
            bestScorer = key;
        }
    });

    // Extraction des données du meilleur joueur
    let manOfTheMatch;
    if (bestScorer) {
        const [player, teamName] = bestScorer.split("__");
        manOfTheMatch = {
            player,
            teamName,
            goals: maxGoals,
            minutesPlayed: 90,
        };
    } else {
        // Cas 0-0 : choisir un joueur de l’équipe la plus performante
        const teamAScore =
            stats.find(s => s.label === "POSSESSION DE BALLE")?.teamAValue ?? 0 +
            stats.find(s => s.label === "ATTAQUES")?.teamAValue ?? 0 +
            stats.find(s => s.label === "TIRS CADRÉS")?.teamAValue ?? 0;

        const teamBScore =
            stats.find(s => s.label === "POSSESSION DE BALLE")?.teamBValue ?? 0 +
            stats.find(s => s.label === "ATTAQUES")?.teamBValue ?? 0 +
            stats.find(s => s.label === "TIRS CADRÉS")?.teamBValue ?? 0;

        const bestTeam = teamAScore >= teamBScore ? match.teamA : match.teamB;
        const teamPlayers = playersByTeam[bestTeam.name] || ["Joueur inconnu"];

        manOfTheMatch = {
            player: teamPlayers[Math.floor(Math.random() * teamPlayers.length)],
            teamName: bestTeam.name,
            goals: 0,
            minutesPlayed: 90,
        };
    }


    return (
        <div className="max-w-6xl mx-auto mt-6 text-white">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-center mb-8 uppercase title text-white/70">
                Statistiques {match.teamA.name} vs {match.teamB.name}
            </h2>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Colonne gauche : Événements */}

                <div className="md:w-1/2 space-y-6">
                    {/* BUTS */}
                    <div className="bg-[#2a2422] p-4 rounded shadow overflow-x-auto">
                        <h3 className="text-orange-400 font-bold text-2xl  mb-4 title">BUTS</h3>
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="text-left text-white/70 border-b border-white/10">
                                    <th>Joueur</th>
                                    <th>Événement</th>
                                    <th>Minute</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...teamAGoals, ...teamBGoals]
                                    .sort((a, b) => a.minute - b.minute)
                                    .map((goal, i) => (
                                        <tr key={i} className="border-b border-white/5">
                                            <td><PlayerWithFlag player={goal.player} teamName={goal.teamName} /></td>
                                            <td><span className="text-red-500">⚽ But</span></td>
                                            <td>{goal.minute}'</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>

                    {/* REMPLACEMENTS */}
                    <div className="bg-[#2a2422] p-4 rounded shadow overflow-x-auto">
                        <h3 className="text-orange-400 font-bold text-2xl  mb-4 title">REMPLACEMENTS</h3>
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="text-left text-white/70 border-b border-white/10">
                                    <th>Sortant</th>
                                    <th></th>
                                    <th>Entrant</th>
                                    <th>Minute</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...teamASubs, ...teamBSubs]
                                    .sort((a, b) => a.minute - b.minute)
                                    .map((sub, i) => (
                                        <tr key={i} className="border-b border-white/5">
                                            <td><PlayerWithFlag player={sub.playerOut} teamName={sub.teamName} /></td>
                                            <td>
                                                <span className=" mx-2">🔁</span>
                                                {/* <span className="text-red-500"><FaArrowLeft /></span>
                <span className="text-green-400 ml-1"><FaArrowRight /></span> */}
                                            </td>
                                            <td><PlayerWithFlag player={sub.playerIn} teamName={sub.teamName} /></td>
                                            <td>{sub.minute}'</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>

                    {/* CARTONS */}
                    <div className="bg-[#2a2422] p-4 rounded shadow overflow-x-auto">
                        <h3 className="text-orange-400 font-bold text-2xl  mb-4 title">CARTONS</h3>
                        <table className="min-w-full text-sm">
                            <thead>
                                <tr className="text-left text-white/70 border-b border-white/10">
                                    <th>Joueur</th>
                                    <th>Type</th>
                                    <th>Minute</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...teamACards, ...teamBCards]
                                    .sort((a, b) => a.minute - b.minute)
                                    .map((card, i) => (
                                        <tr key={i} className="border-b border-white/5">
                                            <td>
                                                <PlayerWithFlag player={card.player} teamName={card.teamName} />
                                            </td>
                                            <td>
                                                {card.type === "yellow" ? (
                                                    <span className="text-yellow-400">🟨 Jaune</span>
                                                ) : (
                                                    <span className="text-red-600">🟥 Rouge</span>
                                                )}
                                            </td>
                                            <td>{card.minute}'</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>

                </div>


                {/* Colonne droite : Statistiques */}
                <div className="md:w-1/2 rounded shadow">
                    <div className="bg-[#2a2422] p-6 rounded shadow w-full">
                        <h3 className="text-orange-400 font-bold text-2xl mb-6 title lg:text-3xl text-center">
                            STATISTIQUES DU MATCH
                        </h3>
                        <div className="space-y-6">
                            {stats.map((stat, idx) => {
                                const total = stat.teamAValue + stat.teamBValue;
                                const teamAWidth = (stat.teamAValue / total) * 100;
                                const teamBWidth = 100 - teamAWidth;

                                const isTeamABetter = stat.teamAValue >= stat.teamBValue;

                                return (
                                    <div key={idx} className="space-y-2">
                                        {/* Label */}
                                        <div className="text-white/70 text-center font-semibold text-sm md:text-base">
                                            {stat.label}
                                        </div>

                                        {/* Barre + valeurs */}
                                        <div className="flex items-center justify-between text-sm md:text-base text-white/80">
                                            <span className="w-10 text-right">{stat.teamAValue}</span>

                                            {/* Barre double couleur */}
                                            <div className="flex-1 mx-3 h-3 bg-gray-800 rounded-full relative overflow-hidden flex">
                                                <div
                                                    className={`h-full rounded-l-full transition-all duration-300 ${isTeamABetter ? "bg-green-600" : "bg-red-700"
                                                        }`}
                                                    style={{ width: `${teamAWidth}%` }}
                                                ></div>
                                                <div
                                                    className={`h-full rounded-r-full transition-all duration-300 ${!isTeamABetter ? "bg-green-600" : "bg-red-700"
                                                        }`}
                                                    style={{ width: `${teamBWidth}%` }}
                                                ></div>
                                            </div>

                                            <span className="w-10 text-left">{stat.teamBValue}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>

                    <div className="bg-[#2a2422] rounded shadow">

                        {/* Homme du match */}
                        <div className="mt-8 bg-[#2a2422] p-4 rounded shadow flex items-center gap-4">
                            <div className="flex-shrink-0">
                                <img
                                    src="https://i.pravatar.cc/100?img=32" // ou une vraie photo si dispo
                                    alt="Homme du match"
                                    className="w-20 h-20 rounded-full border-2 border-orange-500"
                                />
                            </div>
                            <div>
                                <h4 className="text-orange-300 font-semibold text-2xl title mb-1 lg:text-3xl">Homme du match</h4>
                                <div className="flex items-center gap-2 mb-1">
                                    <img
                                        src={flagsByTeam[manOfTheMatch.teamName]}
                                        alt={`${manOfTheMatch.teamName} flag`}
                                        className="w-5 h-auto"
                                    />
                                    <span className="text-white font-bold">{manOfTheMatch.player}</span>
                                </div>
                                <p className="text-sm text-white/80">
                                    {manOfTheMatch.goals} but{manOfTheMatch.goals > 1 ? "s" : ""}, {manOfTheMatch.minutesPlayed} minutes jouées
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EventsMatch;
