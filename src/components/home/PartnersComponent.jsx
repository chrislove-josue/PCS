import React, { useState, useEffect } from "react";
import { imageData } from "../DataFront";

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
    <section className="w-full pb-16 lg:pb-32">
      <div
        className=" mx-auto h-[600px]  relative bg-cover bg-center items-center "
        style={{ backgroundImage: "url(/assets/images/public/stadium.svg)" }}
      >
        <div className="relative z-10 flex items-center px-4 py-4 mx-auto max-w-7xl md:px-12 md:py-12">
          <div className="w-2 h-12 mr-6 bg-custom-orange"></div>
          <h2 className="text-3xl font-medium text-white md:text-5xl title">
            Partenaires
          </h2>
        </div>
        <div className="z-10 px-4 py-4 space-y-8 md:px-16 ">
          <div className="flex justify-center">
            <h3 className="text-5xl font-semibold text-center text-white title">
              Partenaires
            </h3>
          </div>

          <div className="">
            {/* SCROLL HORIZONTAL ici */}
            <div className="flex p-4 space-x-5 overflow-x-auto opacity-50 scrollbar-hide">
              {imageData.map((image, index) => (
                <div
                  key={index}
                  className="h-12 flex-shrink-0 w-auto min-w-[90px]"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-auto h-full"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8 lg:mt-12">
              <button className="px-4 py-2 text-white rounded-md bg-custom-orange subtitle md:w-auto">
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

      <div className="max-w-6xl px-4 mx-auto my-20 md:px-12 lg:px-12 ">
        <div className="z-10 flex items-center w-full mb-8 ">
          <div className="w-2 h-12 mr-6 bg-custom-orange "></div>
          <h2 className="text-2xl font-medium text-black md:text-4xl title">
            Rejoignez l'équipe
          </h2>
        </div>

        <div className="grid grid-cols-1 mt-8 sm:grid-cols-2 sm:gap-24">
          <div className="relative border-4 h-69 border-custom-orange">
            <img
              src="/assets/images/public/black_captain.jpg"
              alt="Black Captain"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col justify-center mt-8 lg:mt-0">
            <h3 className="text-2xl font-bold text-black uppercase md:text-4xl lg:text-6xl title">
              Trouver un poste
            </h3>
            <p className="mt-4 text-black opacity-60">
              Parcourez facilement tous les posts liés au football : actualités,
              événements, conseils d’experts et échanges entre passionnés.
              Trouvez rapidement ce qui vous intéresse !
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
