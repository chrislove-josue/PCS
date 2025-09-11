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
    <section className="w-full">
      <div
        className=" mx-auto h-[600px]  relative bg-cover bg-center items-center "
        style={{ backgroundImage: "url(/assets/images/public/stadium.svg)" }}
      >
        <div className="flex items-center  z-10 relative  max-w-6xl mx-auto  px-4 md:px-12 py-4 md:py-12 lg:px-20 ">
          <div className="w-2 h-12 bg-custom-orange mr-6"></div>
          <h2 className="text-3xl md:text-5xl font-medium title text-white">
            Partenaires
          </h2>
        </div>
        <div className="space-y-8 z-10 px-4 md:px-16 py-4 ">
          <div className="flex justify-center">
            <h3 className="text-5xl font-semibold text-center title text-white">
              Partenaires
            </h3>
          </div>

          <div className="">
            {/* SCROLL HORIZONTAL ici */}
            <div className="flex overflow-x-auto space-x-5 p-4 scrollbar-hide opacity-50">
              {imageData.map((image, index) => (
                <div
                  key={index}
                  className="h-12 flex-shrink-0 w-auto min-w-[90px]"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="h-full w-auto"
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 lg:mt-12 flex justify-center">
              <button className="bg-custom-orange text-white py-2 px-4 subtitle rounded-md md:w-auto">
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

      <div className="my-20  max-w-6xl mx-auto  px-4 md:px-12 lg:px-12 ">
        <div className="flex items-center w-full z-10 mb-8 ">
          <div className="w-2 h-12 bg-custom-orange mr-6 "></div>
          <h2 className="text-2xl md:text-4xl font-medium  text-black title">
            Rejoignez l'équipe
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 sm:gap-24">
          <div className="relative h-69 border-4 border-custom-orange">
            <img
              src="/assets/images/public/black_captain.jpg"
              alt="Black Captain"
              className="object-cover w-full h-full"
            />
          </div>

          <div className="flex flex-col justify-center mt-8 lg:mt-0">
            <h3 className="text-2xl md:text-4xl lg:text-6xl uppercase font-bold title text-black">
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
