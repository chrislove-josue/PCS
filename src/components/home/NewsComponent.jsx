import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ArticleCard from '../../ui-components/Cards/ArticleCard';  
import { articlesData } from '../DataFront';

const NewsComponent = ({ category }) => {
  // Filtrer les articles en fonction de la catégorie
  const filteredArticles = category
    ? articlesData.filter(article => article.category === category)
    : articlesData;

  return (
    <section className=" p-[30px] lg:p-[90px] sm:p-[40px] relative bg-center bg-cover bg-no-repeat container mx-auto"
     style={{ backgroundImage: 'url(/assets/images/public/couper.svg)' }}>
      
      <div className=" absolute top-0 left-0 w-full h-full bg-black opacity-50 z-0"></div>

      {/* section content main  */}
      <div className="mx-auto  relative z-10">
        {/* title section */}
        <div className="flex items-center w-full">
          <div className="w-2 h-16 bg-custom-orange mr-6 ml-6 mt-6 sm:mt-0 sm:ml-0"></div>
          <h2 className="text-3xl mt-4 sm:mt-0 font-semibold text-white">Actualités</h2>
        </div>

        <div className="mt-8 flex justify-end items-center">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-4 flex items-center h-[45px]">
              <FaChevronLeft className="text-custom-orange" />
            </div>
            <div className="bg-white p-4 flex items-center h-[45px]">
              <span className="mr-2 text-sm text-black">Tout Voir</span>
              <FaChevronRight className="text-custom-orange" />
            </div>
          </div>
        </div>

        {/* Articles list */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredArticles.slice(0, 4).map((article) => (
            <ArticleCard
              key={article.id}   
              imageUrl={article.imageUrl}
              date={article.date}
              title={article.title}
              description={article.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsComponent;
