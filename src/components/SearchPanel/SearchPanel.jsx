import React from 'react'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import SearchPanelForm from '../SearchPanelForm/SearchPanelForm'

const SearchPanel = () => {
  return (
    <div className='flex justify-between flex-col gap-8 items-center bg-[#292420] p-8 md:flex-row md:gap-12'>
      <Carousel_text
        subtitle="INSCRIPTION"
        title={
          <h1 className="w-full text-white text-2xl md:text-7xl font-bold mb-1 text-center lg:text-left leading-tight uppercase">
            Lancez une<br />
            demande d’<span className="text-[#FF4500]">achat</span><br />
            ou <span className="text-[#FF4500]">transfert</span>
          </h1>
        }
        content="Développez votre business sportif avec une marque leader et des outils clés en main !"
        buttonText={
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#FF4500] text-white px-6 py-3 rounded hover:bg-[#FF5722] transition">
              Mettre un joueur en vente
            </button>
            <button className="border border-white text-white px-6 py-3 rounded hover:bg-white hover:text-black transition">
              Acheter un joueur
            </button>
          </div>
        }
        className="flex flex-col items-center lg:items-start w-full md:w-1/2"
        subtitleClass="text-[#FF4500] text-2xl md:text-4xl mb-4 text-center title"
        contentClass="text-white text-base md:text-lg mb-8 text-center lg:text-left w-full"
        buttonClass="" // <- vide car on gère tout dans buttonText
      />

      <SearchPanelForm className="w-full w-1/2" />
    </div>
  )
}

export default SearchPanel

