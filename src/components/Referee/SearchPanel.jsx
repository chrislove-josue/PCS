import React from 'react'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import SearchPanelForm from '../SearchPanelForm/SearchPanelForm'
import Carousel from "../../ui-components/Carousel/Carousel";

const SearchPanel = () => {
  return (
    <section className="relative px-4 py-12 min-h-[600px]">
      {/* Arrière-plan carousel */}
      <div className="absolute inset-0 z-0">
        <Carousel className="w-full h-full opacity-80" />
      </div>

      {/* Contenu au-dessus */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        
        {/* Partie gauche : Texte + Boutons */}
        <div className="w-full lg:w-1/2">
          <Carousel_text
            subtitle="PROPOSER OU TROUVER UN"
            title={
              <>
                <span className="text-white title">COACHS ET ARBITRES</span>
              </>
            }
            content="Si vous êtes passionné par le sport et souhaitez jouer un rôle clé dans la gestion et l’organisation de compétitions, Premier Class Soccer vous offre une opportunité unique. Vous pourrez :"
            className="flex flex-col px-3 items-start"
            subtitleClass="text-[#FF4500] text-3xl md:text-4xl uppercase mb-4 text-left font-bold"
            titleClass="text-white text-4xl md:text-6xl py-4 lg:text-7xl font-extrabold leading-tight text-left w-full"
            contentClass="text-white text-base md:text-[16px] font-serif mb-2 text-left w-full subtitle"
            buttonClass=""
          />

          <div className="flex flex-col md:flex-row gap-4 px-3 mt-4 items-start">
            <button className="bg-[#FF4500] text-white px-6 py-3 font-semibold hover:bg-[#ff5a1f] transition-colors">
              Trouvez un arbitre
            </button>
          </div>
        </div>

        {/* Partie droite : Formulaire */}
       <div className="w-full lg:w-1/2 bg-[#292425]/80">
  <SearchPanelForm />
</div>

      </div>
    </section>
  )
}

export default SearchPanel
