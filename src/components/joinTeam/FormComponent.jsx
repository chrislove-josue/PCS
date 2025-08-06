import React, { useState } from 'react';
import ConnexionPage from './auth/ConnexionPage';
import MultiStepForm from '../Concept/MultiStepForm';

function FormComponent() {
    const [isRegistering, setIsRegistering] = useState(false); // false = login

    return (
        <section className="p-4 text-white bg-white/10">
            <div className="w-full max-h-[600px] flex items-center">
                <div className="w-full">
                    {isRegistering ? (
                        <MultiStepForm onSwitchToLogin={() => setIsRegistering(false)} />
                    ) : (
                        <ConnexionPage onSwitchToRegister={() => setIsRegistering(true)} />
                    )}
                </div>
            </div>
        </section>
    );
}

export default FormComponent;
