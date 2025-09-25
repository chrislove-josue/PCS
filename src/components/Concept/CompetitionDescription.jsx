import React from 'react';
// import MultiStepForm from './MultiStepForm';
// import ConnexionPage from './ConnexionPage';
import CompetitionRulesSection from './CompetitionRulesSection';

function CompetitionDescription() {
    // const [showLogin, setShowLogin] = useState(false);

    return (
        <section className="px-6 pt-24 pb-16 bg-gradient-to-r from-gray-900 to-orange-900 lg:pb-32">
            <div className="mx-auto space-y-8 max-w-7xl">
                <div>
                    <div className="pl-4 mb-6 border-l-4 border-orange-600">
                        <h2 className="text-2xl font-bold text-gray-100 title md:text-3xl lg:text-6xl">
                            INSCRIPTION DE VOTRE ÉQUIPE À LA COMPÉTITION
                        </h2>
                    </div>
                    {/* <p className="text-xl font-semibold text-gray-100 text-start md:text-3xl lg:text-6xl title">
            INSCRIPTION DE VOTRE ÉQUIPE À LA COMPÉTITION</p>  */}
                    <p className='font-serif text-sm text-gray-100 md:text-lg'>Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d’une communauté passionnée.</p>
                </div>


                {/* 💡 Flex + height fixée + alignement vertical */}
                <div className="flex items-center justify-between space-x-6">
                    <div className="overflow-y-scroll ">
                        <CompetitionRulesSection />
                    </div>

                    {/* Bloc droit : formulaire ou connexion */}
                    {/* <div className="md:w-1/2 w-full max-h-[600px] flex items-center">
                        <div className="w-full">
                            {showLogin ? (
                                <ConnexionPage onSwitchToRegister={() => setShowLogin(false)} />
                            ) : (
                                <MultiStepForm onSwitchToLogin={() => setShowLogin(true)} />
                            )}
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    );
}


export default CompetitionDescription;