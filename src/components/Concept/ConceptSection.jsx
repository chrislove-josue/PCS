import React from 'react';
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
                    <h3 className="text-3xl md:text-4xl font-extrabold text-black mb-6">
                        Présentation Générale
                    </h3>
                    <p className="text-black opacity-65 text-justify leading-relaxed">
                        Premier Class Soccer est une initiative révolutionnaire dans le monde
                        du football amateur. Ce tournoi est conçu pour offrir une plateforme de qualité aux talents locaux
                        et amateurs, leur permettant de s’épanouir et de se faire remarquer dans un environnement professionnel.
                        Le but est de créer une communauté de passionnés de football, de favoriser la compétition saine et
                        de promouvoir les valeurs de sportivité et de camaraderie.
                        Sed in design and publishing industries since the 1500s.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ConceptSection;
