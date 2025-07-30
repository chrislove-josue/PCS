import React, { useEffect, useState } from 'react';

const RecruitmentModal = ({ isOpen, onClose }) => {
  const [visible, setVisible] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      // Lancer l'animation un court instant après le montage
      setTimeout(() => setAnimateIn(true), 10);
    } else {
      setAnimateIn(false);
      // Attendre la fin de la transition avant de démonter
      setTimeout(() => setVisible(false), 300);
    }
  }, [isOpen]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300 ${
          animateIn ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Modal slide-in */}
      <div
        className={`relative w-full max-w-lg h-full bg-black text-white p-6 overflow-y-auto shadow-lg transform transition-transform duration-300 ease-in-out ${
          animateIn ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-4 text-gray-100 hover:text-white text-4xl"
        >
          &times;
        </button>

        {/* Form */}
        <form className="space-y-4 ">
          <h2 className="text-4xl title font-bold mb-4">Avis de recrutement</h2>

          <div>
            <label className="block text-sm mb-1">Titre de la demande</label>
            <input
              type="text"
              className="w-full p-2 bg-transparent border border-white rounded"
              placeholder="Ex: Recrutement défenseur"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Poste recherché</label>
            <input
              type="text"
              className="w-full p-2 bg-transparent border border-white rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Nombre de poste disponible</label>
            <input
              type="number"
              className="w-full p-2 bg-transparent border border-white rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Délai</label>
            <input
              type="text"
              className="w-full p-2 bg-transparent border border-white rounded"
              placeholder="Ex: 15 août 2025"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Documents à fournir</label>
            <input
              type="text"
              className="w-full p-2 bg-transparent border border-white rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Processus de recrutement</label>
            <input
              type="text"
              className="w-full p-2 bg-transparent border border-white rounded"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              className="w-full p-2 bg-transparent border border-white rounded"
              rows={4}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-4 rounded"
          >
            Publier l'annonce
          </button>
        </form>
      </div>
    </div>
  );
};

export default RecruitmentModal;
