import React, { useState } from 'react';
import target from '../../assets/target.png';

const rulesData = [
    {
        id: 'premierClass',
        title: 'Règles Spécifiques au Concept PremierClassSoccer',
        items: [
            {
                subtitle: 'Format Innovant du Match',
                description: [
                    'Première Période : Se joue selon les règles standard avec 11 joueurs de chaque côté.',
                    'Deuxième Période : Se joue à 9 contre 9, offrant plus d\'espace et dynamisant le jeu.',
                    'Troisième Période : Se joue à 11 contre 11 et les buts marqués comptent double.'
                ],
            },

            {
                subtitle: 'Intervalle entre les Matchs',
                description: 'Lors des tournois et du championnat, un intervalle de 25 minutes est prévu entre chaque match pour permettre le changement d\'équipes et d\'arbitres.',
            },
            {
                subtitle: 'Système de Points pour la Phase Nationale',
                description: 'Lors des tournois et du championnat, un intervalle de 25 minutes est prévu entre chaque match pour permettre le changement d\'équipes et d\'arbitres.',
            },
            {
                subtitle: 'Commission sur Signature avec un Club Pro',
                description: 'Les joueurs acceptant de participer au championnat PremierClassSoccer acceptent de signer un accord avec Premier Class Soccer. En cas de signature avec un club professionnel, le joueur participant accepte de reverser 10% de son salaire, et ce pendant cinq ans, même après la fin du championnat.',
            },
            {
                subtitle: 'Retard et Forfait',
                description: 'En cas de retard d\'une équipe au début d\'un match, ce retard sera considéré comme un forfait, ce qui entraînera l\'élimination de l\'équipe du tournoi.',
            }
        ],
    },
    {
        id: 'equipements',
        title: 'Equipements et Tenue',
        items: [
            {
                subtitle: 'Uniformes :',
                description: 'Les équipes doivent porter des uniformes neutres, ne représentant aucune équipe professionnelle ou associative existante. Les uniformes peuvent inclure les logos des sponsors.',
            },
            {
                subtitle: 'Ballon de Match :',
                description: 'Les ballons utilisés doivent être conformes aux standards FIFA.',
            },
            {
                subtitle: 'Sécurité :',
                description: 'Chaque joueur doit fournir un certificat médical de moins de 3 mois et une assurance civile pour les matchs, ainsi qu\'une autorisation parentale pour les mineurs.',
            },
        ],
    },
    {
        id: 'arbitrage',
        title: 'Arbitrage',
        items: [
            {
                subtitle: 'Arbitres :',
                description: 'Chaque match sera officié par 1 arbitre principal et 2 arbitres assistants avec roulement à chaque match. Un arbitre principal et deux arbitres assistants de réserve seront disponibles en cas de besoin.',
            },
            {
                subtitle: 'Décisions de l\'Arbitre :',
                description: 'Les décisions de l\'arbitre sont finales et doivent être respectées par tous les joueurs et le personnel de l\'équipe.',
            },
            {
                subtitle: 'Note :',
                description: 'Ces règles sont conçues pour offrir un tournoi compétitif et dynamique, tout en assurant la sécurité et le fair-play entre les équipes participantes.',
            },
        ],
    },
];

const CompetitionRulesSection = () => {
    const [openSectionId, setOpenSectionId] = useState(null);

    const toggleSection = (id) => {
        setOpenSectionId((prevId) => (prevId === id ? null : id));
    };

    return (
        <section className="bg-gradient-to-r from-gray-900 to-orange-900 pb-12 px-2 max-h-[600px] overflow-y-scroll scrollbar-hide">
            <div className="p-2 mx-auto space-y-6 font-sans text-gray-300 rounded-lg">
                {rulesData.map(({ id, title, items }) => (
                    <div key={id} className="border border-[#ff5a00] rounded-lg p-4">
                        {/* Titre principal */}
                        <div className="bg-[#ff5a00] rounded px-6 py-3 max-w-max mb-4">
                            <h2 className="text-lg font-bold tracking-wide text-center text-white select-none md:text-xl lg:text-2xl title">
                                {title}
                            </h2>
                        </div>

                        {/* Titre et bouton */}
                        <div
                            className={`flex items-center ${openSectionId === id ? 'justify-end' : 'justify-between'
                                } cursor-pointer select-none`}
                            onClick={() => toggleSection(id)}
                        >
                            {openSectionId !== id && (
                                <h3 className="flex items-center mb-1 text-gray-400 underline lg:text-2xl md:text-xl font-sans-medium title">
                                    <img
                                        src={target}
                                        alt=""
                                        className="w-4 h-4 mr-2"
                                        style={{ filter: 'brightness(0) invert(1)' }}
                                    />
                                    {items.length > 0 ? items[0].subtitle : 'Détails'}
                                </h3>
                            )}

                            <div className="flex items-center justify-center w-12 h-12 text-white bg-orange-600 rounded-full focus:outline-none">
                                {openSectionId === id ? '⬆' : '➡'}
                            </div>
                        </div>


                        {/* Contenu */}
                        <div className="my-4 font-serif text-sm leading-relaxed text-gray-400">
                            {openSectionId === id ? (
                                // Tous les items (affichage complet)
                                <div className="space-y-3">
                                    {items.map(({ subtitle, description }, index) => (
                                        <div key={index} className="mb-4">
                                            {subtitle && (
                                                <h4 className="flex items-center my-2 text-gray-400 underline lg:text-2xl md:text-xl font-sans-medium title"> <img src={target} alt="" className='w-4 h-4 mr-2' style={{ filter: 'brightness(0) invert(1)' }} /> {subtitle}</h4>
                                            )}
                                            {description && (
                                                Array.isArray(description) ? (
                                                    description.map((line, i) => (
                                                        <p key={i} className="text-gray-200">- {line}</p>
                                                    ))
                                                ) : (
                                                    <p className="text-gray-200">- {description}</p>
                                                )
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                // Seulement un extrait du 1er item
                                <p className="my-4 text-sm text-gray-200">
                                    {items.length > 0 && !Array.isArray(items[0].description)
                                        ? items[0].description.slice(0, 200) + '...'
                                        : Array.isArray(items[0].description)
                                            ? items[0].description[0].slice(0, 200) + '...'
                                            : ''}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>

    );
};

export default CompetitionRulesSection;