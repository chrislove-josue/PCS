import React from "react";

const BestPlayersComponent = () => {
  return (
    <section
      className="  p-6 relative bg-cover bg-center z-10 overflow-x-auto w-full container mx-auto"
      style={{ backgroundImage: "url(/assets/images/public/bg.png)" }}
    >
      {/* <div className="absolute inset-0 bg-slate-500 opacity-90"></div> */}

      <div className="flex items-center relative z-10">
        <div className="w-2 h-16 bg-custom-orange mr-6"></div>
        <h2 className="text-3xl font-semibold text-white">Meilleurs Joueurs</h2>
      </div>

      {/* Carousel Section */}
      <div className="mt-10 sm:flex sm:overflow-x-auto gap-10 relative z-20 w-full  nonescrollbar  flex-nowrap">
        <div className="bg-transparent p-5  sm:min-w-full lg:w-[300px] mr-4">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex justify-center items-center border-4 border-custom-orange">
              <img
                src="/assets/images/public/christiano_red.jpeg"
                alt="Player"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="ml-6 z-20">
              <h3 className=" mt-8 sm:mt-0 text-5xl sm:text-7xl text-custom-orange font-bold">
                Christiano Ronaldo
              </h3>
              <p className="text-base sm:text-lg  mt-4 text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Curabitur vehicula felis eget turpis gravida, eget varius risus
                dapibus.
              </p>
              <span className="text-2xl text-white mt-4 block">
                Conversion des tirs
              </span>
              <div className="w-full bg-white h-5 mt-2 relative">
                <div className="absolute bg-custom-orange h-5 p-1 w-[18%]">
                  <span className="absolute right-0 top-0 text-sm text-white">
                    18%
                  </span>
                </div>
              </div>
              <span className="text-2xl text-white mt-4 block">
                Participation au but
              </span>
              <div className="w-full bg-white h-5 mt-2 relative">
                <div className="absolute bg-custom-orange h-5 w-[45%]">
                  <span className="absolute right-0 top-0 text-sm text-white">
                    45%
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="text-custom-orange text-4xl font-semibold">
                  Trophées
                </h4>
                <p className="text-base sm:text-lg  mt-4 text-white">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Integer nec odio. Praesent libero.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 w-[400px] ">
                <img
                  src="/assets/images/public/gold_ball.png"
                  alt="Trophy"
                  className=""
                />
                <img
                  src="/assets/images/public/uefa.png"
                  alt="Trophy"
                  className=""
                />
                <img
                  src="/assets/images/public/liga.png"
                  alt="Trophy"
                  className=""
                />
              </div>

              {/* button a droite bg orange */}
              <div className="mt-6 flex justify-start">
                <button className="bg-custom-orange text-white px-6 py-3 ">
                  Voir plus
                </button>
              </div>
            </div>
          </div>
          
        </div>

        <div className="bg-transparent p-5  min-w-full ">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="flex justify-center items-center border-4 border-custom-orange">
              <img
                src="/assets/images/public/christiano_red.jpeg"
                alt="Player"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="ml-6">
              <h3 className="text-5xl mt-8 sm:mt-0 sm:text-7xl text-custom-orange font-bold">
                Christiano Ronaldo
              </h3>
              <p className="text-base sm:text-lg  mt-4 text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Curabitur vehicula felis eget turpis gravida, eget varius risus
                dapibus.
              </p>
              <span className="text-lg text-white mt-4 block">
                Conversion des tirs
              </span>
              <div className="w-full bg-white h-5 mt-2 relative">
                <div className="absolute bg-custom-orange h-5 w-[18%]">
                  <span className="absolute right-0 top-0 text-sm text-white">
                    18%
                  </span>
                </div>
              </div>
              <span className="text-lg text-white mt-4 block">
                Participation au but
              </span>
              <div className="w-full bg-white h-5 mt-2 relative">
                <div className="absolute bg-custom-orange h-5 w-[45%]">
                  <span className="absolute right-0 top-0 text-sm text-white">
                    45%
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <h4 className="text-custom-orange text-4xl font-semibold">
                  Trophées
                </h4>
                <p className="text-base sm:text-lg  mt-4 text-white">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Integer nec odio. Praesent libero.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 w-[400px] ">
                <img
                  src="/assets/images/public/gold_ball.png"
                  alt="Trophy"
                  className=""
                />
                <img
                  src="/assets/images/public/uefa.png"
                  alt="Trophy"
                  className=""
                />
                <img
                  src="/assets/images/public/liga.png"
                  alt="Trophy"
                  className=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestPlayersComponent;
