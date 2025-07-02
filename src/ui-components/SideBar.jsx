import React, { useState, useEffect, useRef } from 'react';

const SideBar = ({ title, Categories }) => {
  // État pour gérer l'ouverture/fermeture du Sidebar
  const [isOpen, setIsOpen] = useState(false);

  // Référence pour détecter les clics à l'extérieur du SideBar
  const sidebarRef = useRef(null);

  // Fonction pour basculer l'état du SideBar
  const toggleSidebar = () => {
    setIsOpen(!isOpen); 
  };

  // Fonction pour fermer le SideBar si on clique à l'extérieur
  const closeSidebarIfClickedOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  // Ajouter l'écouteur d'événement pour les clics en dehors du SideBar
  useEffect(() => {
    document.addEventListener('mousedown', closeSidebarIfClickedOutside);

    // Nettoyer l'événement lorsque le composant est démonté
    return () => {
      document.removeEventListener('mousedown', closeSidebarIfClickedOutside);
    };
  }, []);

  return (
    <div>
      {/* Fond sombre semi-transparent derrière le SideBar (seulement si le SideBar est ouvert) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-50 z-40" 
          onClick={toggleSidebar} // Fermer le Sidebar quand on clique sur le fond
        />
      )}

      {/* Icône "sort" (hamburger) sur mobile */}
      <div className="sm:hidden flex gap-x-2  p-4 bg-black h-12 w-full  "
      
      onClick={toggleSidebar}  // On clique sur l'icône pour ouvrir/fermer 
       >
        <img 
          src="/assets/images/public/sort.png" 
          alt="Sort Icon" 
          className="h-5 cursor-pointer"
        />
        <span className="text-base text-white">{title}</span>
      </div>

      {/* SideBar */}
      <div 
        ref={sidebarRef}  // Attacher la référence à la sidebar
        className={`fixed sm:top-0 top-24 left-0 z-40 bg-black text-white sm:w-52 lg:w-64 h-full p-4 transition-transform duration-300 ${isOpen ? 'transform-none' : '-translate-x-full'} sm:relative sm:translate-x-0`} 
      >
        {/* Ligne de filtre avec texte dynamique et icône */}
        <div className="flex items-center gap-x-2 mb-6">
          <img src="/assets/images/public/sort.png" alt="Sort Icon" className="h-5" /> 
          <span className="text-base">{title}</span>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {Categories.map((category) => (
            <div key={category.id}>
              <h4 className="text-sm font-medium text-gray-300">{category.title}</h4>  {/* Affichage du titre de chaque catégorie */}
              <hr className="border-gray-600 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
