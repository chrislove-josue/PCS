import React, { useState } from 'react';
import SameTeamPlayers from './SameTeamPlayers';
import MatchSchedule from '../calendar/MatchSchedule';

function DetailsPlayer({ player }) {
    const [activeTab, setActiveTab] = useState('matchs');
    const [season, setSeason] = useState('2024–2025');
    const [competitionFilter, setCompetitionFilter] = useState('Toutes');

    const statsData = [
        {
            competition: "La liga",
            matches: 15,
            goals: 8,
            assists: 5,
            redCards: 2,
            yellowCards: 1,
            playTime: "125min"
        },
        {
            competition: "Coupe de France",
            matches: 23,
            goals: 8,
            assists: 5,
            redCards: 2,
            yellowCards: 1,
            playTime: "125min"
        },
        {
            competition: "Matchs amicaux internationaux",
            matches: 14,
            goals: 8,
            assists: 5,
            redCards: 2,
            yellowCards: 1,
            playTime: "125min"
        },
        {
            competition: "Can",
            matches: 17,
            goals: 8,
            assists: 5,
            redCards: 2,
            yellowCards: 1,
            playTime: "125min"
        }
    ];

    const filteredStats = competitionFilter === 'Toutes'
        ? statsData
        : statsData.filter(stat => stat.competition === competitionFilter);

    if (!player) {
        return <p className="text-white">Aucun joueur sélectionné.</p>;
    }

    // Fonction pour générer dynamiquement les infos du joueur
    const generatePlayerInfos = () => {
        return {
            "Poste": "Attaquant - Avant-centre",
            "Numéro de maillot": 9,
            "Lieu de naissance": "Paris - France",
            "Âge": 26,
            "Taille": "178 cm",
            "Poids": "73 kg",
            "Club": "Real Madrid",
            "Équipe nationale": "France"
        };
    };

    const infos = generatePlayerInfos();

    return (
        <div className="relative w-full z-0 overflow-hidden">
        {/* Carousel plein écran en arrière-plan */}

        <div className="py-6 rounded-lg text-white w-full">
            {/* Header - photo + infos */}
            <div className="flex flex-col md:flex-row justify-between gap-6 w-full">
                {/* Image */}
                <img
                    src={player.image}
                    alt={player.name}
                    className="w-[150px] h-[150px] object-cover border-4 border-[#FF4500] rounded"
                />

                {/* Infos Joueur */}
                <div className="flex-1 grid justify-between gap-y-2 gap-x-6">
                    <h2 className="text-3xl font-bold col-span-2">{player.name}</h2>

                    {Object.entries(infos).map(([label, value]) => (
                        <p key={label} className="text-sm text-gray-300">
                            <span className="text-white font-semibold">{label}</span> :{" "}
                            <span className={label === "Équipe du club" ? "text-orange-500" : "text-gray-400"}>
                                {value}
                            </span>
                        </p>
                    ))}
                </div>

            </div>

            <div>
                <div className="flex  md:justify-end md:items-end mt-12">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded mt-4 md:mt-0">
                        Acheter le joueur
                    </button>
                </div>
            </div>
            {/* Tabs */}
            <div className="mt-8 border-b border-gray-700 flex gap-8">
                <button
                    className={`pb-2 ${activeTab === 'matchs' ? 'border-b-2 border-orange-500 text-orange-500' : 'text-gray-400'}`}
                    onClick={() => setActiveTab('matchs')}
                >
                    Matchs
                </button>
                <button
                    className={`pb-2 ${activeTab === 'statistique' ? 'border-b-2 border-orange-500 text-orange-500' : 'text-gray-400'}`}
                    onClick={() => setActiveTab('statistique')}
                >
                    Statistique
                </button>
            </div>

            {/* Tab content */}
            <div className="mt-6">
                {activeTab === 'matchs' && (
                    <div className='px-2'>
                        <MatchSchedule />
                    </div>
                )}
                {activeTab === 'statistique' && (
                    <div className="mt-6  py-4">

                        <h3 className="text-lg font-semibold text-orange-500">
                            Statistiques par saison
                        </h3>
                        <div className="flex flex-col md:flex-row md:items-end md:justify-end mb-6 gap-4">
                            {/* Filtres */}
                            <div className="flex flex-wrap gap-4 items-center">
                                {/* Saison */}
                                <div className='flex flex-col space-y-2'>
                                    <label className="text-sm text-white">Saison</label>
                                    <select
                                        value={season}
                                        onChange={(e) => setSeason(e.target.value)}
                                        className="bg-[#1c1c1c] text-white border border-gray-600 px-2 py-1 rounded"
                                    >
                                        <option value="2024–2025">2024–2025</option>
                                        <option value="2023–2024">2023–2024</option>
                                    </select>
                                </div>

                                {/* Compétition */}
                                <div className='flex flex-col space-y-2'>
                                    <label className="text-sm text-white">Compétition</label>
                                    <select
                                        value={competitionFilter}
                                        onChange={(e) => setCompetitionFilter(e.target.value)}
                                        className="bg-[#1c1c1c] text-white border border-gray-600 px-2 py-1 rounded"
                                    >
                                        <option value="Toutes">Toutes</option>
                                        {statsData.map((s, i) => (
                                            <option key={i} value={s.competition}>{s.competition}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className=''>
                                    {/* Bouton */}
                                    <button
                                        className="bg-orange-500 hover:bg-orange-600 mt-6 text-white px-4 py-0.5"
                                    >
                                        Chercher
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Tableau des statistiques */}
                        <div className="overflow-x-auto subtitle text-sm">
                            <table className="w-full text-left border border-gray-700">
                                <thead className="bg-[#1c1c1c] text-orange-400">
                                    <tr>
                                        <th className="p-2">Compétition</th>
                                        <th className="p-2">Matchs</th>
                                        <th className="p-2">Buts</th>
                                        <th className="p-2">Passes</th>
                                        <th className="p-2">Ctn Rouge</th>
                                        <th className="p-2">Ctn Jaune</th>
                                        <th className="p-2">Temps de jeu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStats.map((stat, index) => (
                                        <tr key={index} className="border-t border-gray-700 text-gray-200">
                                            <td className="p-2">{stat.competition}</td>
                                            <td className="p-2">{stat.matches}</td>
                                            <td className="p-2">{String(stat.goals).padStart(2, '0')}</td>
                                            <td className="p-2">{String(stat.assists).padStart(2, '0')}</td>
                                            <td className="p-2">{String(stat.redCards).padStart(2, '0')}</td>
                                            <td className="p-2">{String(stat.yellowCards).padStart(2, '0')}</td>
                                            <td className="p-2">{stat.playTime}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>
                )}

                {/* Titre */}
                <div className="py-20 lg:py-32 subtitle">
                    <div className='flex justify-between flex-wrap space-y-4'>
                        <div className='flex items-center'>
                            <div className="w-2 h-8 bg-orange-500 mr-4"></div>
                            <h2 className="text-2xl font-semibold title">Autres joueurs de la même équipe</h2>
                        </div>

                        <div className='flex items-center'>
                            <h2 className="font-serif">Voir tous les joueurs de l'équipe</h2>
                        </div>
                    </div>
                    <div className="opacity-80">
                    <SameTeamPlayers />
                    </div>
                </div>

            </div>
        </div>
        </div>
    );
}

export default DetailsPlayer;
