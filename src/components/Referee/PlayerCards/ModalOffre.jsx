import React from "react";
import SearchPanelForm from "../../SearchPanelForm/SearchPanelForm";

const ModalOffre = ({ isOpen, onClose }) => {
    return (
        <div className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black bg-opacity-50"
                onClick={onClose}
            />

            {/* Panneau latéral */}
            <div className="relative w-full max-w-lg bg-[#292425] text-white shadow-lg p-6 h-full overflow-y-auto">
                <h2 className="text-3xl font-bold mb-4 text-[#FF4500] px-2">Faire une offre à un arbitre</h2>

                <SearchPanelForm />
                <button
                    className="absolute top-6 right-4 text-white text-4xl"
                    onClick={onClose}
                >
                    &times;
                </button>
            </div>
        </div>
    );
};

export default ModalOffre;
