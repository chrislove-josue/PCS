import React, { useState, useEffect, useRef } from 'react';

const SideBar = ({ title, Categories, onCategorySelect, selectedCategory }) => {
  // État pour gérer l'ouverture/fermeture du Sidebar
  const [isOpen, setIsOpen] = useState(false);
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

  // Fonction pour gérer le clic sur une catégorie
  const handleCategoryClick = (categoryId) => {
    if (onCategorySelect) {
      onCategorySelect(categoryId);
    }
    // Fermer le sidebar sur mobile après sélection
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', closeSidebarIfClickedOutside);
    return () => {
      document.removeEventListener('mousedown', closeSidebarIfClickedOutside);
    };
  }, []);

  return (
    <div>
      {/* Fond sombre semi-transparent */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black opacity-50 z-40" 
          onClick={toggleSidebar}
        />
      )}

      {/* Bouton mobile */}
      <div 
        className="sm:hidden flex gap-x-2 p-4 bg-black h-12 w-full items-center"
        onClick={toggleSidebar}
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
        ref={sidebarRef}
        className={`fixed sm:top-0 top-24 left-0 z-40 bg-black text-white sm:w-52 lg:w-64 h-full p-4 transition-transform duration-300 ${isOpen ? 'transform-none' : '-translate-x-full'} sm:relative sm:translate-x-0`} 
      >
        {/* En-tête simplifié sans bouton de réinitialisation */}
        <div className="flex items-center gap-x-2 mb-6">
          <img src="/assets/images/public/sort.png" alt="Sort Icon" className="h-5" /> 
          <span className="text-base">{title}</span>
        </div>

        {/* Liste des catégories cliquables */}
        <div className="space-y-2">
          {Categories.map((category) => (
            <div 
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`p-2 rounded cursor-pointer transition-colors ${
                selectedCategory === category.id 
                  ? 'bg-[#FF4500] text-white' 
                  : 'hover:bg-gray-800 text-gray-300'
              }`}
            >
              <h4 className="text-sm font-medium">{category.title}</h4>
              <hr className="border-gray-600 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBar;