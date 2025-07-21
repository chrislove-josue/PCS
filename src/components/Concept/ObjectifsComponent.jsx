import React, { useState, useEffect } from 'react';
import Button2 from '../../ui-components/Button/Button2';

function ObjectifsComponent() {

      const objectifs = [
        {
          id: 1,
          title: 'Offrir une plateforme compétitive',
          description:
            "Organiser des tournois structurés et bien gérés où les équipes et les joueurs peuvent s'affronter dans des conditions optimales.",
        },
        {
          id: 2,
          title: 'Encourager le développement des talents',
          description:
            "Permettre aux jeunes joueurs de s’exprimer, d’apprendre et de progresser grâce à un environnement encadré par des professionnels.",
        },
        {
          id: 3,
          title: 'Favoriser l\'inclusion et l\'équité',
          description:
            "Créer une ligue accessible à tous, peu importe leur origine ou leur niveau, dans un esprit de respect et de fair-play.",
        },
      ];
    
      const [currentIndex, setCurrentIndex] = useState(0);
    
      const handleNext = () => {
        setCurrentIndex((prevIndex) =>
          prevIndex === objectifs.length - 1 ? 0 : prevIndex + 1
        );
      };
    
      useEffect(() => {
        const interval = setInterval(() => {
          setCurrentIndex((prevIndex) =>
            prevIndex === objectifs.length - 1 ? 0 : prevIndex + 1
          );
        }, 10000); // 10000 ms = 10 secondes
    
        return () => clearInterval(interval); // Nettoyage à la fin
      }, [objectifs.length]);
    
  return (
    <div>
        {/* Objectifs avec image + carousel */}
        <div className="grid items-center grid-cols-1 gap-8 md:grid-cols-2 title">
          {/* Image Messi */}
          <img
            src="/assets/images/messi_objectif.svg"
            alt="Messi"
            className="object-cover w-full h-full rounded-lg"
          />

          {/* Carousel Objectifs */}
          <div className=''>
            <span className="inline-block px-3 py-1 mb-2 font-serif text-xl text-orange-700 uppercase bg-white rounded md:text-2xl lg:text-4xl">
              Objectifs
            </span>

            <h2 className="mt-4 text-2xl font-bold uppercase md:text-4xl lg:text-6xl">
              {objectifs[currentIndex].title}
            </h2>

            <p className="max-w-xl mt-4 text-base md:text-lg">
              {objectifs[currentIndex].description}
            </p>

            {/* bloc actions & progression */}
            <div className="flex items-center gap-4 mt-6">


              {/* points + bouton Suivant sur une seule ligne */}
              <div className="flex items-center gap-2">
                {objectifs.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-4 h-4 rounded-full transition ${currentIndex === index
                      ? 'bg-orange-600'
                      : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                    aria-label={`Objectif ${index + 1}`}
                  />
                ))}

                <button
                  onClick={handleNext}
                  className="p-1 px-3 ml-2 text-lg text-white transition duration-200 bg-orange-600 rounded-md hover:bg-orange-800"
                >
                  Suivant
                </button>
              </div>


            </div>
            {/* bouton d’inscription */}
            <Button2
              text="S'inscrire"
              className="px-6 py-2 mt-12 text-white transition duration-300 bg-orange-500 rounded-lg shadow-md hover:bg-orange-600"
            />

          </div>
        </div>
    </div>
  )
}

export default ObjectifsComponent
