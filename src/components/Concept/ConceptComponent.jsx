import React from "react";

const ConceptComponent = () => {
  return (
    <section
      className="bg-transparent p-6 container mx-auto"
      style={{ backgroundImage: "url(/assets/images/public/conceptimg.png)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-12">
        {/* Left side */}
        <div className="flex items-center h-auto sm:h-[500px] sm:col-span-3">
          <div className="bg-white w-2 h-full mr-4 sm:mr-6 rounded-lg shadow-[0_0_15px_10px_rgba(255,140,0,0.7)]"></div>

          <div className="text-white uppercase justify-center ml-4 ">
            <div className="text-4xl mb-2 title  sm:mb-3 ">
              <span className="text-custom-orange">Bienvenue dans</span>
              <span className="text-white ml-2">premier class soccer</span>
            </div>

            <div className="text-5xl title font-bold sm:text-6xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              Entrez dans un <span className="text-custom-orange">nouveau</span>
            </div>
            <div className="text-2xl title font-bold sm:text-6xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              <span className="text-custom-orange">championnat</span> et bien
            </div>
            <div className="text-xl title font-bold  sm:text-5xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              plus encore
            </div>

            <button className="bg-white title font-bold text-custom-orange w-[150px] sm:w-[180px] py-2 px-6 mt-4 sm:mt-6">
              Entrez
            </button>
          </div>
        </div>

        {/* Right side   */}
        <div className="bg-transparent h-auto sm:h-[700px] sm:mb-24 sm:col-span-2 ">
          <img
            src="/assets/images/public/mbappe.png"
            alt="Image Concept"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default ConceptComponent;
