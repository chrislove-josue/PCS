import React from "react";
import Layout from "../layouts/LayoutComponent";
import Tournament from "../components/Tournament/Tournament";

import img1 from "../assets/arriere_plan.jpg";
import Carousel from "../ui-components/Carousel/Carousel";

const Teams = () => {
  const images = [img1];

  return (
    <Layout>
      <div className="relative w-full min-h-screen overflow-hidden">

        {/* Arrière-plan carousel */}
        <div className="absolute inset-0 z-0">
          <Carousel
            images={images}
            className="absolute inset-0 h-full w-full z-0"
          />

          {/* Voile sombre */}
          <div className="absolute inset-0 bg-black/70 z-10 pointer-events-none" />
        </div>

        {/* Effet visuel au centre */}
        <div className="absolute bottom-1/4 left-1/2 w-[300px] h-[400px] sm:w-[400px] sm:h-[500px] md:w-[500px] md:h-[600px] -translate-x-1/2 translate-y-1/2 bg-[#FF4500] bg-opacity-20 rounded-full blur-3xl z-20 pointer-events-none" />

        {/* Contenu principal */}
        <div className="relative z-30 px-4 sm:px-8 md:px-16 py-10">
          <Tournament />
        </div>

      </div>
    </Layout>
  );
};

export default Teams;
