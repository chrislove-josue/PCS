import React, { useState } from 'react';
import MultiStepForm from './MultiStepForm';
import ConnexionPage from './ConnexionPage';
import CompetitionRulesSection from './CompetitionRulesSection';

function CompetitionDescription() {
    const [showLogin, setShowLogin] = useState(false);

    return (
        <section className="bg-gradient-to-r from-gray-900 to-orange-900 pt-24 pb-12 px-6">
            <div className="max-w-6xl mx-auto space-y-8">
                <div>
                    <div className="border-l-4 border-orange-600 pl-4 mb-6">
                        <h2 className="text-gray-100 font-bold title text-2xl md:text-3xl lg:text-6xl">
                            INSCRIPTION DE VOTRE ÉQUIPE À LA COMPÉTITION
                        </h2>
                    </div>
                    {/* <p className="text-start text-gray-100 font-semibold text-xl md:text-3xl lg:text-6xl title">
            INSCRIPTION DE VOTRE ÉQUIPE À LA COMPÉTITION</p>  */}
                    <p className='text-gray-100 font-serif text-sm md:text-lg'>Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d’une communauté passionnée.</p>
                </div>


                {/* 💡 Flex + height fixée + alignement vertical */}
                <div className="md:flex md:space-x-6 md:items-center justify-between">
                    {/* Bloc gauche : règlements avec scroll */}
                    <div className="md:w-1/2 w-full max-h-[600px] overflow-y-scroll">
                        <CompetitionRulesSection />
                    </div>

                    {/* Bloc droit : formulaire ou connexion */}
                    <div className="md:w-1/2 w-full max-h-[600px] flex items-center">
                        <div className="w-full">
                            {showLogin ? (
                                <ConnexionPage onSwitchToRegister={() => setShowLogin(false)} />
                            ) : (
                                <MultiStepForm onSwitchToLogin={() => setShowLogin(true)} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}


export default CompetitionDescription;