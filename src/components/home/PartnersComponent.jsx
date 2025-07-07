import React, { useState, useEffect } from "react";
import { imageData } from '../DataFront';

//
const PartnersComponent = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [
    "/assets/images/public/mbappe_smiling.jpg",
    "/assets/images/public/kids_playing.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % 2);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full container mx-auto">
      <div
        className=" mx-auto h-[600px]  p-6 relative bg-cover bg-center items-center "
        style={{ backgroundImage: "url(/assets/images/public/stadium.svg)" }}
      >
        <div className="flex items-center relative z-10">
          <div className="w-2 h-16 bg-custom-orange mr-6"></div>
          <h2 className="text-3xl font-semibold text-white">Partenaires</h2>
        </div>

        <div className="mt-10 space-y-10 z-10">
          <div className="flex justify-center">
            <h3 className="text-5xl font-bold text-center text-white">
              Partenaire
            </h3>
          </div>

          <div className="">
            {/* c'est ici */}        
            <div className="flex overflow-x-auto space-x-5 p-4 nonescrollbar ">
      {imageData.map((image, index) => (
        <div key={index} className=" w-auto    h-11">
          <img src={image.url} alt={image.title} />
        </div>
      ))}
    </div>

            <div className="mt-8 flex justify-center">
              <button className="bg-custom-orange text-white py-2 px-4 rounded-md md:w-auto">
                Devenez partenaire
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="">
        <img
          src={images[currentImage]}
          alt="Changing"
          className="w-full h-[600px] object-cover"
        />
      </div>

      <div className="my-20 ">
        <div className="flex items-center w-full z-10 mb-8 ">
          <div className="w-2 h-12 bg-custom-orange mr-6 ml-6"></div>
          <h2 className="text-2xl md:text-4xl font-serif title text-gray-900">
            Rejoignez l'équipe
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 sm:gap-24 p-6">
          <div className="relative h-69 border-4 border-custom-orange">
            <img
              src="/assets/images/public/black_captain.jpg"
              alt="Black Captain"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col justify-center mt-8 lg:mt-0">
            <h3 className="text-xl font-bold text-gray-800">
              Trouver un poste
            </h3>
            <p className="mt-4 text-gray-600">
              Découvrez des opportunités de carrière dans des entreprises
              partenaires et postulez directement pour rejoindre une équipe
              dynamique.
            </p>
            <button className="mt-6 text-base uppercase text-white bg-custom-orange h-[40px] w-[200px] ">
              Rejoignez l'équipe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersComponent;
