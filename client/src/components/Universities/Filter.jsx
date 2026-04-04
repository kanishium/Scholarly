import React from 'react'

const Filter = ({ f, setSelectedState,selectedState}) => {
    return (
        <button
            onClick={() => setSelectedState(f)}
            className={`px-4 py-1 rounded-full text-sm border hover:cursor-pointer ${selectedState === f
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600"
                }`}
        >
            {f}
        </button>
    )
}

export default Filter