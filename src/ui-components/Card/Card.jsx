import React from 'react'

const Card = ({ icon, title, description }) => {
  return (
    <div className="bg-[#141414] text-white p-4 shadow-md rounded">
        {/* Icône */}
        <div className="flex justify-start mb-8">
            <img src={icon} alt={title} className="h-10 w-10 filter brightness-0 invert" />
        </div>

        {/* Titre */}
        <h3 className="text-lg font-bold mb-2 text-start">{title}</h3>

        {/* Description */}
        <p className="text-sm text-white-300 text-start leading-6">{description}</p>
    </div>
  )
}

export default Card
