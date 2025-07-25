import React from 'react'

const Title = ({ children, className = "" }) => {
  return (
    <div className={`flex items-center py-16 gap-2 ${className}`}>
        <div className="w-2 h-12 bg-[#FF4500]"></div>
        <h2 className="md:text-4xl text-3xl font-medium title text-white">
            {children}
        </h2>
    </div>
  )
}

export default Title