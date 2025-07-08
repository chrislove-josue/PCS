import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const rulesData = [
    {
        id: 'premierClass',
        title: 'Règles Spécifiques au Concept PremierClassSoccer',
        items: [
            {
                subtitle: 'Première Période :',
                description: 'Se joue selon les règles standard avec 11 joueurs de chaque côté.',
            },
            {
                subtitle: 'Deuxième Période :',
                description: 'Se joue à 9 contre 9, offrant plus d’espace et dynamisant le jeu.',
            },
        ],
    },
    {
        id: 'equipements',
        title: 'Equipements et Tenue',
        items: [
            {
                subtitle: 'Uniformes :',
                description: 'Les joueurs doivent porter des uniformes identiques pour leur équipe.',
            },
        ],
    },
    {
        id: 'inscriptions',
        title: "Processus d'Inscription",
        items: [
            {
                subtitle: 'Date limite :',
                description: "Toutes les inscriptions doivent être envoyées avant le 15 août.",
            },
        ],
    },
    {
        id: 'sanctions',
        title: 'Sanctions et Pénalités',
        items: [
            {
                subtitle: 'Cartons :',
                description: 'Un carton rouge entraîne une suspension immédiate d’un match.',
            },
        ],
    },
    {
        id: 'arbitrage',
        title: 'Arbitrage',
        items: [
            {
                subtitle: 'Rôle de l’arbitre :',
                description: "L’arbitre est souverain sur le terrain et ses décisions sont finales.",
            },
        ],
    },
];

const CompetitionRulesSection = () => {
    // Ici on stocke uniquement l'id de la section ouverte, ou null si aucune
    const [openSectionId, setOpenSectionId] = useState(null);

    const toggleSection = (id) => {
        // Si la section cliquée est déjà ouverte, on la ferme, sinon on ouvre la nouvelle
        setOpenSectionId((prevId) => (prevId === id ? null : id));
    };

    return (
<section className="bg-gradient-to-r from-gray-900 to-orange-900 pb-12 px-2 max-h-[600px] overflow-y-scroll scrollbar-hide">
          
            <div className=" mx-auto p-2 space-y-6  rounded-lg text-gray-300 font-sans">
                {rulesData.map(({ id, title, items }) => (
                    <div key={id} className="border border-[#ff5a00] rounded-lg p-4">
                        <div className="bg-[#ff5a00] rounded px-6 py-3 max-w-max mb-4">
                            <h2 className="text-white text-center font-bold tracking-wide text-lg md:text-xl lg:text-2xl title select-none">{title}</h2>
                        </div>

                        <div
                            className="flex justify-between items-center cursor-pointer select-none"
                            onClick={() => toggleSection(id)}
                        >
                            <h3 className="underline underline-offset-2 font-semibold text-gray-200 text-base">
                                {items.length > 0 ? items[0].subtitle : 'Détails'}
                            </h3>
                            <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center text-[#ff5a00]">
                                {openSectionId === id ? <FiChevronUp /> : <FiChevronDown />}
                            </div>
                        </div>

                        {openSectionId === id && (
                            <div className="mt-4 text-sm space-y-3 text-gray-400 leading-relaxed">
                                {items.map(({ subtitle, description }, index) => (
                                    <p key={index}>
                                        <strong className="text-gray-300">{subtitle}</strong><br />
                                        {description}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section >

    );
};

export default CompetitionRulesSection;
