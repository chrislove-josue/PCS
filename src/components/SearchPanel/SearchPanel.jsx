import React from 'react'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import SearchPanelForm from '../SearchPanelForm/SearchPanelForm'

// 
const SearchPanel = () => {
  return (
    <div className='flex justify-between flex-col gap-8 items-center bg-[#292420] p-8 md:flex-row md:gap-12'>
      <Carousel_text 
        subtitle="CHERCHEZ"
        title="Joueurs ou Coachs"
        content="Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d'une communauté passionnée."
        buttonText="INSCRIVEZ-VOUS"
        className="flex flex-col items-center lg:items-start"
        subtitleClass="text-[#FF4500] text-2xl md:text-4xl mb-4 text-center title"
        titleClass="text-white text-4xl md:text-7xl font-bold mb-1 text-center lg:text-left w-full"
        contentClass="text-white text-base md:text-lg mb-8 text-center lg:text-left w-full"
        buttonClass="bg-[#FF4500] text-white px-8 py-3 rounded hover:bg-[#FF5722] transition-colors self-center lg:self-start"
      />
      <SearchPanelForm
        className="w-full w-1/2" 
      />
    </div>
  )
}

export default SearchPanel
