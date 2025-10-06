import { useState } from 'react'
import { useRouter } from 'next/router'

export default function AddRestaurant() {
  const [form, setForm] = useState({
    name: '',
    cuisine: '',
    rating: '',
    priceRange: '',
    location: ''
  })
  const router = useRouter()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const stored = localStorage.getItem('restaurants')
    const restaurants = stored ? JSON.parse(stored) : []
    restaurants.push(form)
    localStorage.setItem('restaurants', JSON.stringify(restaurants))
    router.push('/')
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Add Favorite Restaurant</h1>
      <form onSubmit={handleSubmit} className="max-w-md">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Cuisine</label>
          <input type="text" name="cuisine" value={form.cuisine} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Rating (1-5)</label>
          <input type="number" name="rating" min="1" max="5" value={form.rating} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Price Range</label>
          <select name="priceRange" value={form.priceRange} onChange={handleChange} required className="w-full px-3 py-2 border rounded">
            <option value="">Select</option>
            <option value="$">$</option>
            <option value="$$">$$</option>
            <option value="$$$">$$$</option>
            <option value="$$$$">$$$$</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Location</label>
          <input type="text" name="location" value={form.location} onChange={handleChange} required className="w-full px-3 py-2 border rounded" />
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Add Restaurant</button>
      </form>
    </div>
  )
}
