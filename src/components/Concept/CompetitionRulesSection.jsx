import React, { useState } from 'react';
import target from '../../assets/target.png';
import { FaArrowRight, FaArrowDown } from 'react-icons/fa';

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
        <section className="mb-12 px-2 max-h-full overflow-y-auto scrollbar-hide transition-all duration-700 ease-in-out">
            <div className="flex items-start overflow-x-auto snap-x snap-mandatory scrollbar-hide space-x-4 p-2 font-sans text-gray-300 rounded-lg max-w-full">
                {rulesData.map(({ id, title, items }) => (
                    <div
                        key={id}
                        className={`snap-start border border-[#ff5a00] rounded-lg p-4 bg-transparent flex-shrink-0 transition-[max-width] duration-700 ease-in-out ${openSectionId === id ? 'min-w-[250px] max-w-[65%]' : 'min-w-[250px] max-w-[50%]'
                            }`}

                    >
                        {/* Titre principal */}
                        <div className="bg-[#ff5a00] rounded px-6 py-3 w-full mb-4 text-center">
                            <h2 className="text-lg font-bold tracking-wide text-white select-none md:text-xl lg:text-2xl title">
                                {title}
                            </h2>
                        </div>

                        {/* Header */}
                        <div
                            className={`flex items-center ${openSectionId === id ? 'justify-end' : 'justify-between'} cursor-pointer select-none`}
                            onClick={() => toggleSection(id)}
                        >
                            {openSectionId !== id && (
                                <>
                                    <h3 className="flex items-center mb-1 text-xl text-gray-100 md:text-2xl font-sans-medium title">
                                        <img
                                            src={target}
                                            alt=""
                                            className="w-4 h-4 mr-2"
                                            style={{ filter: 'brightness(0) invert(1)' }}
                                        />
                                        {items.length > 0 ? items[0].subtitle : 'Détails'}
                                    </h3>
                                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-orange-600 text-white transition-colors duration-300">
                                        <FaArrowRight
                                            className={`w-5 h-5 transform transition-transform duration-300 ${openSectionId === id ? 'rotate-90' : ''
                                                }`}
                                        />
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Contenu */}
                        <div className="my-4 font-serif text-sm leading-relaxed text-gray-400">
                            {openSectionId === id ? (
                                <>
                                    {/* Contenu animé */}
                                    <div
                                        className={`transition-all duration-500 ease-in-out overflow-hidden ${openSectionId === id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                                            }`}
                                    >

                                        <div className="my-4 font-serif text-sm leading-relaxed text-gray-400 pr-8 md:pr-16 pl-2">
                                            {items.map(({ subtitle, description }, index) => (
                                                <div key={index} className="mb-4">
                                                    {subtitle && (
                                                        <h4 className="flex items-center my-2 text-xl text-gray-100 md:text-2xl font-sans-medium title">
                                                            <img
                                                                src={target}
                                                                alt=""
                                                                className="w-4 h-4 mr-2"
                                                                style={{ filter: 'brightness(0) invert(1)' }}
                                                            />
                                                            {subtitle}
                                                        </h4>
                                                    )}
                                                    {description &&
                                                        (Array.isArray(description) ? (
                                                            description.map((line, i) => (
                                                                <p key={i} className="text-gray-300 subtitle">- {line}</p>
                                                            ))
                                                        ) : (
                                                            <p className="text-gray-300 subtitle">- {description}</p>
                                                        ))}
                                                </div>
                                            ))}

                                            </div>
                                            {/* Flèche vers le bas en bas du bloc */}
                                            <div className="flex justify-end -mt-8 lg:-mt-16">
                                                <button
                                                    onClick={() => toggleSection(id)}
                                                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white text-orange-600 hover:bg-orange-100 transition-colors duration-300"
                                                    aria-label="Fermer la section"
                                                >
                                                    <FaArrowDown className="w-5 h-5" />
                                                </button>
                                        </div>
                                    </div>


                                </>
                            ) : (

                                <p className="my-4 text-sm text-gray-200 subtitle">
                                    {(() => {
                                        if (items.length === 0) return '';

                                        const firstDesc = items[0].description;

                                        const text = Array.isArray(firstDesc)
                                            ? firstDesc.join(' ')
                                            : typeof firstDesc === 'string'
                                                ? firstDesc
                                                : '';

                                        return text.slice(0, 250) + (text.length > 250 ? '...' : '');
                                    })()}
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
