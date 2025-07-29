import React, { useState, useEffect } from 'react';
import SideBarFiltre from '../../ui-components/SideBarFiltre';
import { categoriesData, productsData as originalProducts } from '../DataFront';
import ProductCard from '../../ui-components/ProductCard/ProductCard';
import Pagination from '../../ui-components/pagination';

const generateMockProducts = (baseProducts, totalNeeded) => {
  const mockProducts = [];
  let idCounter = 1;

  while (mockProducts.length < totalNeeded) {
    for (const product of baseProducts) {
      if (mockProducts.length >= totalNeeded) break;
      mockProducts.push({
        ...product,
        id: `${product.id}-${idCounter}`,
        // name: `${product.name} ${idCounter}`,
      });
      idCounter++;
    }
  }

  return mockProducts;
};

const ProductHero = ({ onProductClick }) => {
  const { title, categories } = categoriesData;

  const [filters, setFilters] = useState({
    category: null,
    priceRange: [0, 2000],
    colors: [],
    sizes: [],
    style: null,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(12); // par défaut grand écran

  // Gestion responsive : 12 produits sur grand écran, 8 sinon
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setProductsPerPage(8);
      } else {
        setProductsPerPage(12);
      }
    };

    handleResize(); // Appel initial
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  // Générer 24 produits
  const productsData = generateMockProducts(originalProducts, 24);

  const filteredProducts = productsData.filter((product) => {
    const matchCategory =
      !filters.category || product.categoryId === filters.category;
    const matchPrice =
      product.price >= filters.priceRange[0] &&
      product.price <= filters.priceRange[1];
    const matchColor =
      filters.colors.length === 0 ||
      filters.colors.some((color) => product.colors?.includes(color));
    const matchSize =
      filters.sizes.length === 0 ||
      filters.sizes.some((size) => product.sizes?.includes(size));
    const matchStyle = !filters.style || product.style === filters.style;

    return (
      matchCategory &&
      matchPrice &&
      matchColor &&
      matchSize &&
      matchStyle
    );
  });

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  return (
    <section>
      <div
        style={{
          background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`,
        }}
      >
        <div className="flex flex-col md:flex-row justify-start w-full px-4 lg:px-8 mx-auto max-w-6xl">
          <div className="w-full md:w-1/4">
            <SideBarFiltre
              title={title}
              Categories={categories}
              filters={filters}
              onFiltersChange={handleFiltersChange}
            />
          </div>

          <div className="relative w-full p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
  <ProductCard 
    key={product.id} 
    product={product} 
    onClick={onProductClick} // 👈 Important
  />
))}

            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
