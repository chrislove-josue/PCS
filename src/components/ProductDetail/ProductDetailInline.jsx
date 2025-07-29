import React, { useState } from 'react';
import { Minus, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { categoriesData, productsData } from '../DataFront';
import ProductList from '../ProductsList/ProductList';

const ProductDetailInline = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(product);
    const [showProductList, setShowProductList] = useState(false);  // Correction ici

    const category = categoriesData.categories.find(c => c.id === selectedProduct.categoryId);

    const handleQuantityChange = (delta) => {
        setQuantity(prev => Math.max(1, prev + delta));
    };

    const renderStars = (rating) => (
        [...Array(5)].map((_, index) => (
            <span key={index} className={`text-sm ${index < rating ? 'text-white' : 'text-gray-600'}`}>
                ★
            </span>
        ))
    );

    // Produits similaires (tu peux modifier ou garder)
    const similarProducts = [
        productsData.find(p => p.id === 1),
        productsData.find(p => p.id === 2),
        productsData.find(p => p.id === 4),
        productsData.find(p => p.id === 5),
        productsData.find(p => p.id === 3),
    ].filter(Boolean);

    // Fonction appelée quand on clique sur un produit dans ProductList pour revenir à ce détail
    const handleProductClick = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
        setSelectedSize(null);
        setShowProductList(false);
    };

    if (showProductList) {
        // Affiche la liste des produits à la place
        return <ProductList onProductClick={handleProductClick} />;
    }

    return (
        <div className="bg-black text-white min-h-screen p-8">

            {/* Détail produit */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
                <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-[400px] object-contain"
                />

                <div>
                    <h1 className="text-4xl lg:text-5xl title font-bold mb-2">{selectedProduct.name.toUpperCase()}</h1>
                    <div className="flex gap-1 mb-2 font-semibold text-6xl">
                        {renderStars(selectedProduct.rating)}
                    </div>
                    <p className="text-orange-500 font-semibold text-xl">{selectedProduct.price.toFixed(2)}€</p>

                    <p className="text-gray-300 text-sm mt-4">Catégorie : {category?.title || 'Inconnue'}</p>

                    <div className="flex items-center gap-3 mt-2">
                        <span>Couleurs :</span>
                        {selectedProduct.colors?.map((color, i) => (
                            <div
                                key={i}
                                className="w-5 h-5 rounded-full border"
                                style={{
                                    backgroundColor:
                                        color.toLowerCase() === 'blanc' ? '#fff' :
                                            color.toLowerCase() === 'noir' ? '#000' : color,
                                }}
                                title={color}
                            />
                        ))}
                    </div>

                    <div className="mt-4">
                        <p className="mb-1">Taille :</p>
                        <div className="flex flex-wrap gap-2">
                            {selectedProduct.sizes?.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-3 py-1 border ${selectedSize === size ? 'bg-orange-500 text-white' : 'bg-gray-700 text-white'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                        <button onClick={() => handleQuantityChange(-1)} className="bg-gray-700 px-2 py-1 rounded">
                            <Minus size={16} />
                        </button>
                        <span>{quantity}</span>
                        <button onClick={() => handleQuantityChange(1)} className="bg-gray-700 px-2 py-1 rounded">
                            <Plus size={16} />
                        </button>

                        <button className="ml-6 px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded">
                            Ajouter au panier
                        </button>
                    </div>
                </div>
            </div>

            {/* Produits similaires */}
            <div className="bg-black text-white px-8 py-12 mt-16">
                <div className="flex items-center justify-between mb-8 border-b-2 border-white pb-2">
                    <h2 className="text-2xl lg:text-4xl font-semibold title">De la même catégorie</h2>
                    <div className="flex gap-2">
                        <button className="w-12 h-12 bg-white text-black rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => setShowProductList(true)}
                            className="w-12 h-12 bg-orange-500 text-white rounded flex items-center justify-center hover:bg-orange-600 transition-colors"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-5 gap-6">
                    {similarProducts.length === 0 && (
                        <p className="text-white col-span-5">Pas de produit similaire.</p>
                    )}
                    {similarProducts.map((prod, index) => (
                        <div
                            key={index}
                            className="group cursor-pointer"
                            onClick={() => {
                                setSelectedProduct(prod);
                                setQuantity(1);
                                setSelectedSize(null);
                            }}
                        >
                            <div className="relative mb-4 w-full h-[300px] border-4 border-orange-500 hover:border-transparent rounded-lg overflow-hidden transition-all duration-300">
                                <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-full h-full object-cover opacity-50 hover:opacity-90 transition duration-700 ease-in-out"
                                />
                            </div>

                            <div className="flex gap-1 mb-2">{renderStars(prod.rating)}</div>

                            <h3 className="text-white font-medium mb-1 text-sm">{prod.name}</h3>
                            <p className="text-orange-500 font-semibold text-sm">{prod.price.toFixed(2)}€</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailInline;
