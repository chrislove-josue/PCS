import React, { useState } from 'react';
import ConnexionPage from './auth/ConnexionPage';
import MultiStepForm from '../Concept/MultiStepForm';

function FormComponent() {
    const [showLogin, setShowLogin] = useState(false);

    return (
        <section className=" p-4 bg-white/10 text-white">

            {/* Bloc droit : formulaire ou connexion */}
            <div className=" w-full max-h-[600px] flex items-center">
                <div className="w-full">
                    {showLogin ? (
                        <ConnexionPage onSwitchToRegister={() => setShowLogin(false)} />
                    ) : (
                        <MultiStepForm onSwitchToLogin={() => setShowLogin(true)} />
                    )}
                </div>
            </div>
        </section>
    );
}
export default FormComponent;