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

        <div className="absolute inset-0 z-0">
          <Carousel
            images={images}
            className="absolute inset-0 h-full w-full z-0"
          />

          <div className="absolute inset-0 bg-black/70 z-10 pointer-events-none" />
        </div>

        <div className="absolute top-1/2 left-1/2 w-[900px] h-[1000px] -translate-x-1/2 -translate-y-1/2 bg-orange-400/30 rounded-full blur-3xl z-20 pointer-events-none" />

        <div className="relative z-30">
          <Tournament />
        </div>
        
      </div>

    </Layout>
  );
};

export default Teams;
