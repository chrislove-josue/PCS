import React from "react";

const ModalOffre = ({ isOpen, onClose }) => {
    return (
        <div className={`fixed inset-0 z-50 flex justify-end transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black bg-opacity-50"
                onClick={onClose}
            />

            {/* Panneau latéral */}
            <div className="relative w-full max-w-xl bg-[#292425] text-white shadow-lg p-6 h-full overflow-y-auto">
                <h2 className="text-3xl font-bold mb-4 text-[#FF4500] px-2">
                    Rejoindre la franchise
                </h2>

                <form action="" className="grid grid-cols-2 gap-4 px-2 subtitle py-8">
                    <div className="col-span-2">
                        <label className="block mb-1">Profil</label>
                        <select className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded">
                            <option>Joueur</option>
                            <option>Entraîneur</option>
                            <option>Staff</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Nom complet</label>
                        <input type="text" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" placeholder="Nom complet" />
                    </div>

                    <div>
                        <label className="block mb-1">Date de Naissance</label>
                        <input type="date" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div>
                        <label className="block mb-1">Email</label>
                        <input type="email" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div>
                        <label className="block mb-1">Numéro de téléphone</label>
                        <input type="tel" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div>
                        <label className="block mb-1">Nationalité</label>
                        <input type="text" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div>
                        <label className="block mb-1">Poste de Jeu</label>
                        <select className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded">
                            <option>Gardien</option>
                            <option>Défenseur</option>
                            <option>Milieu</option>
                            <option>Attaquant</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Pied fort</label>
                        <select className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded">
                            <option>Gauche</option>
                            <option>Droit</option>
                            <option>Ambidextre</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Taille</label>
                        <input type="text" placeholder="cm" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div>
                        <label className="block mb-1">Poids</label>
                        <input type="text" placeholder="kg" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div >
                        <label className="block mb-1">Club actuel ou précédent</label>
                        <input type="text" className="w-full p-2 bg-[#1e1c1d] border border-gray-600 rounded" />
                    </div>

                    <div className="col-span-2 flex justify-start mt-4">
                        <button type="submit" className="bg-[#FF4500] hover:bg-orange-800 text-white font-medium py-2 px-4">
                            Envoyer
                        </button>
                    </div>
                </form>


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
