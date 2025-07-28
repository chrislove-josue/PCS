import React from 'react'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import SearchPanelForm from '../SearchPanelForm/SearchPanelForm'

// 
const SearchPanel = () => {
  return (
    <section className="bg-[#292420] py-12 px-4">
      
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-12">
      
      {/* Partie gauche : Texte + Boutons */}
      <div className="w-full lg:w-1/2">
        <Carousel_text
          subtitle="INSCRIPTION"
          title={
            <>
              LANCEZ UNE <br />
              DEMANDE <span className="text-white">D’</span>
              <span className="text-[#FF4500]">ACHAT</span><br />
              <span className="text-[#FF4500]">OU TRANSFERT</span>
            </>
          }
          content="Développez votre business sportif avec une marque leader et des outils clés en main !"
          className="flex flex-col px-3 items-start"
          subtitleClass="text-[#FF4500] text-3xl md:text-4xl title uppercase mb-4 text-left"
          titleClass="text-white text-4xl md:text-6xl lg:text-7xl font-bold title leading-tight text-left w-full"
          contentClass="text-white subtitle text-base font-serif mb-8 text-left w-full"
          buttonClass="" // on gère les boutons en dehors
        />
  
        <div className="flex flex-col md:flex-row gap-4 px-3 mt-4 items-start">
          <button className="bg-[#FF4500] text-white px-6 py-3 rounded font-semibold hover:bg-[#ff5a1f] transition-colors">
            Mettre un joueur en vente
          </button>
          <button className="border border-white text-white px-6 py-3 rounded font-semibold hover:bg-white hover:text-black transition-colors">
            Acheter un joueur
          </button>
        </div>
      </div>
  
      {/* Partie droite : Formulaire */}
      <div className="w-full lg:w-1/2 bg-[#292425] ">
        <SearchPanelForm />
      </div>
    </div>
  </section>
  
  )
}

export default SearchPanel
