import React, { useState, useEffect, useRef } from 'react';

const COLORS = ['green', 'red', 'yellow', 'orange', 'cyan', 'blue', 'purple', 'pink', 'black', 'white'];
const SIZES = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'];
const STYLES = ['Décontracté', 'Formel', 'Féminin', 'Masculin'];

const SideBarFiltre = ({ title, Categories, filters, onFiltersChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const closeSidebarIfClickedOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', closeSidebarIfClickedOutside);
    return () => document.removeEventListener('mousedown', closeSidebarIfClickedOutside);
  }, []);

  const handleCategoryClick = (categoryId) => {
    const newCategory = filters.category === categoryId ? null : categoryId;
    onFiltersChange({ category: newCategory });

    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };


  // const handlePriceChange = (event) => {
  //   const maxPrice = Number(event.target.value);
  //   onFiltersChange({ priceRange: [0, maxPrice] });
  // };

  const toggleColor = (color) => {
    const colors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    onFiltersChange({ colors });
  };

  const toggleSize = (size) => {
    const sizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFiltersChange({ sizes });
  };

  const selectStyle = (style) => {
    onFiltersChange({ style: filters.style === style ? null : style });
  };

  return (
    <div>
      {isOpen && <div className="fixed inset-0 bg-black opacity-50 z-40" onClick={toggleSidebar} />}

      {/* Mobile Toggle */}
      <div className="sm:hidden flex gap-x-2 p-4 bg-black h-12 w-full items-center" onClick={toggleSidebar}>
        <img src="/assets/images/public/sort.png" alt="Sort Icon" className="h-5 cursor-pointer" />
        <span className="text-base text-white title">{title}</span>
      </div>

      <div
  ref={sidebarRef}
  className={`fixed sm:top-0 top-24 left-0 z-40 bg-black min-h-screen text-white sm:w-52 lg:w-64 h-full p-4 transition-transform duration-300 overflow-y-auto sm:overflow-visible ${isOpen ? 'transform-none' : '-translate-x-full'} sm:relative sm:translate-x-0`}
  style={{ backgroundColor: 'black' }}

>

        {/* En-tête */}
        <div className="flex items-center gap-x-2 mb-6">
          <img src="/assets/images/public/sort.png" alt="Sort Icon" className="h-5" />
          <span className="text-xl title">{title}</span>
        </div>

        {/* Catégories */}
        <div className="mb-6 border-b border-gray-600 pb-2">
          <div onClick={() => handleCategoryClick(null)} className={`p-2 rounded cursor-pointer ${filters.category === null ? 'bg-[#FF4500]' : 'hover:bg-[#cc5022]'} text-sm`}>
            Tous les produits
          </div>
          {Categories.map((cat) => (
            <div key={cat.id} onClick={() => handleCategoryClick(cat.id)} className={`p-2 rounded cursor-pointer ${filters.category === cat.id ? 'bg-[#FF4500]' : 'hover:bg-[#cc5022]'} text-sm`}>
              {cat.title}
            </div>
          ))}
        </div>

        {/* Prix */}
       <div className="mb-6 border-b border-gray-600 pb-4">
  <h4 className="mb-2 text-white font-semibold">Prix</h4>

  <div className="flex items-center space-x-4">
    <div className="flex flex-col w-full">
      <label htmlFor="min-price" className="text-sm text-gray-400 mb-1">Min</label>
      <input
  id="min-price"
  type="range"
  min="0"
  max={filters.priceRange[1] - 10} // marge minimale de 10
  step="10"
  value={filters.priceRange[0]}
  onChange={(e) => {
    const newMin = Number(e.target.value);
    onFiltersChange({ priceRange: [newMin, filters.priceRange[1]] });
  }}
  className="w-full"
/>
      <span className="text-sm text-white mt-1">${filters.priceRange[0]}</span>
    </div>

    <div className="flex flex-col w-full">
      <label htmlFor="max-price" className="text-sm text-gray-400 mb-1">Max</label>
      <input
  id="max-price"
  type="range"
  min={filters.priceRange[0] + 10} // marge minimale de 10
  max="2000"
  step="10"
  value={filters.priceRange[1]}
  onChange={(e) => {
    const newMax = Number(e.target.value);
    onFiltersChange({ priceRange: [filters.priceRange[0], newMax] });
  }}
  className="w-full"
/>
      <span className="text-sm text-white mt-1">${filters.priceRange[1]}</span>
    </div>
  </div>

  <p className="text-sm text-gray-400 mt-4 text-center">
    Plage sélectionnée : <span className="text-white">${filters.priceRange[0]}</span> – <span className="text-white">${filters.priceRange[1]}</span>
  </p>
</div>



        {/* Couleurs */}
        <div className="mb-6 border-b border-gray-600 pb-2">
          <h4 className="mb-2">Couleurs</h4>
          <div className="flex flex-wrap gap-2">
            {COLORS.map(color => (
              <div
                key={color}
                className={`w-6 h-6 rounded-full border-2 cursor-pointer ${filters.colors.includes(color) ? 'border-white' : 'border-gray-500'}`}
                style={{ backgroundColor: color }}
                onClick={() => toggleColor(color)}
              />
            ))}
          </div>
        </div>

        {/* Taille */}
        <div className="mb-6 border-b border-gray-600 pb-2">
          <h4 className="mb-2">Taille</h4>
          <div className="flex flex-wrap gap-2">
            {SIZES.map(size => (
              <div
                key={size}
                onClick={() => toggleSize(size)}
                className={`px-2 py-1 text-xs rounded border cursor-pointer ${filters.sizes.includes(size) ? 'bg-white text-black' : 'bg-gray-800 text-white'}`}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        {/* Style */}
        <div className="mb-6">
          <h4 className="mb-2">Style</h4>
          {STYLES.map(style => (
            <div
              key={style}
              onClick={() => selectStyle(style)}
              className={`p-2 rounded cursor-pointer text-sm ${filters.style === style ? 'bg-[#FF4500]' : 'hover:bg-[#cc5022]'}`}
            >
              {style}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideBarFiltre;
