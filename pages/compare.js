import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Compare() {
  const [restaurants, setRestaurants] = useState([])
  const [selected, setSelected] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('restaurants')
    if (stored) {
      setRestaurants(JSON.parse(stored))
    }
  }, [])

  const toggleSelect = (index) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index))
    } else if (selected.length < 3) {
      setSelected([...selected, index])
    }
  }

  const selectedRestaurants = selected.map(i => restaurants[i]).filter(Boolean)

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Compare Restaurants</h1>
      <Link href="/" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">Back to Home</Link>
      <div className="mb-4">
        <h2 className="text-xl mb-2">Select up to 3 restaurants to compare:</h2>
        <div className="flex flex-wrap gap-2">
          {restaurants.map((restaurant, index) => (
            <button
              key={index}
              onClick={() => toggleSelect(index)}
              className={`px-3 py-1 rounded ${selected.includes(index) ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            >
              {restaurant.name}
            </button>
          ))}
        </div>
      </div>
      {selectedRestaurants.length > 0 && (
        <table className="table-auto w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">Attribute</th>
              {selectedRestaurants.map((_, i) => (
                <th key={i} className="border border-gray-300 px-4 py-2">{selectedRestaurants[i].name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Cuisine</td>
              {selectedRestaurants.map((r, i) => <td key={i} className="border border-gray-300 px-4 py-2">{r.cuisine}</td>)}
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Rating</td>
              {selectedRestaurants.map((r, i) => <td key={i} className="border border-gray-300 px-4 py-2">{r.rating}/5</td>)}
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Price Range</td>
              {selectedRestaurants.map((r, i) => <td key={i} className="border border-gray-300 px-4 py-2">{r.priceRange}</td>)}
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-semibold">Location</td>
              {selectedRestaurants.map((r, i) => <td key={i} className="border border-gray-300 px-4 py-2">{r.location}</td>)}
            </tr>
          </tbody>
        </table>
      )}
    </div>
  )
}
