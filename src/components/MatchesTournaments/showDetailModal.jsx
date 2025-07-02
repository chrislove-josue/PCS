import React, { useEffect, useState } from "react";
import TournamentDetail from "./tournamentDetail";

// Dans ShowDetailModal.jsx
const ShowDetailModal = ({ tournament, closeModal }) => {
  const [isMobile, setIsMobile] = useState(false);

  // Vérifie si l'écran est petit (taille inférieure à 'md')
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px correspond à la largeur de 'md' dans Tailwind
    };

    // Initial check
    checkMobile();

    // Écoute les changements de taille de fenêtre
    window.addEventListener("resize", checkMobile);

    // Nettoyer l'écouteur d'événements lorsque le composant est démonté
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMobile) {
    return null; // Ne rien rendre sur les écrans plus larges
  }

  return (
    <div>
      <div
        className="fixed z-50 inset-0 overflow-y-auto container mx-auto"
        onClick={closeModal} // Fermer le modal en cliquant à l'extérieur
      >
        <div className="flex items-end justify-center min-h-screen p-1  text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
          </div>

          <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true"
          >
            &#8203;
          </span>

          <div
            className="inline-block align-bottom bg-white rounded-lg p-1  text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-headline"
            onClick={(e) => e.stopPropagation()} // Empêcher la fermeture du modal en cliquant dedans
          >
            <div className="sm:flex sm:items-start bg-black ">
              <TournamentDetail tournament={tournament} />
            </div>
            <div className="absolute top-0 right-0 pt-4 pr-4">
              <button
                type="button"
                onClick={closeModal}
                className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <span className="sr-only">Close</span>
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowDetailModal;
