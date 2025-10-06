import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Home() {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('restaurants')
    if (stored) {
      setRestaurants(JSON.parse(stored))
    }
  }, [])

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Favorite Restaurants</h1>
      <Link href="/add" className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block">Add Restaurant</Link>
      <Link href="/compare" className="bg-green-500 text-white px-4 py-2 rounded mb-4 inline-block ml-2">Compare Restaurants</Link>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {restaurants.map((restaurant, index) => (
          <div key={index} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{restaurant.name}</h2>
            <p>Cuisine: {restaurant.cuisine}</p>
            <p>Rating: {restaurant.rating}/5</p>
            <p>Price Range: {restaurant.priceRange}</p>
            <p>Location: {restaurant.location}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
