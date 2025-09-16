import React from "react";
// import conceptImg from '/assets/images/public/black_captain.jpg'; // Remplace par ton image réelle

const ConceptSection = () => {
    return (
        <section className="py-12 px-4 md:px-8 bg-white max-w-6xl mx-auto">
                    <h2 className="text-xl md:text-3xl lg:text-5xl title font-semibold text-black mb-4 border-l-8 border-orange-600 pl-3 uppercase">
                        Concept De Premier Class Soccer
                    </h2>
            <div className="flex flex-col md:flex-row items-center pt-6 gap-10">
                {/* Bloc gauche : image  */}
                <div className="md:w-1/2">
                    <div className="border-4 border-orange-600">
                        <img
                            src="/assets/images/public/black_captain.jpg"
                            alt="Joueurs de football"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>

        {/* Bloc droit : texte de présentation */}
        <div className="md:w-1/2">
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-extrabold title text-black mb-6">
            Présentation Générale
          </h3>
        <div  className="text-black opacity-65 leading-relaxed subtitle text-[14px]">
            <p className="mb-4">
            Premier Class Soccer est une initiative innovante qui révolutionne
            le football amateur en offrant une plateforme professionnelle aux
            jeunes talents de 17 à 23 ans. Conçu pour révéler, accompagner et
            promouvoir ces joueurs, le tournoi combine compétition, formation et
            visibilité afin de leur permettre de progresser dans un
            environnement structuré et dynamique. 
          </p>
          <p>Bien plus qu’un simple
            championnat, Premier Class Soccer est une communauté de passionnés
            qui valorise la sportivité, l’inclusion et l’excellence. Grâce à son
            format unique et ses infrastructures modernes, il propose une
            expérience inoubliable qui connecte le football amateur au monde
            professionnel. </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default ConceptSection;
