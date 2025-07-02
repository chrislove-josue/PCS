import React from 'react'

const InputField = ({ label, type = "text" }) => {
  return (
    <div className="flex flex-col">
        <label className="block text-gray-700 font-medium mb-4">{label}</label>
        <input
            type={type}
            className="w-full px-4 py-2 border border-gray-700 rounded focus:ring-2 focus:ring-teal-500 focus:outline-none"
        />
    </div>
  )
}

export default InputField