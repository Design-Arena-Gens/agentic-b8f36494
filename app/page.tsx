'use client'

import { useState } from 'react'

interface Category {
  id: string
  name: string
  icon: string
}

interface Restaurant {
  id: string
  name: string
  cuisine: string
  rating: number
  deliveryTime: string
  image: string
  featured: boolean
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories: Category[] = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'food', name: 'Food', icon: '🍕' },
    { id: 'groceries', name: 'Groceries', icon: '🛒' },
    { id: 'pharmacy', name: 'Pharmacy', icon: '💊' },
    { id: 'pets', name: 'Pets', icon: '🐾' },
    { id: 'flowers', name: 'Flowers', icon: '🌸' },
  ]

  const restaurants: Restaurant[] = [
    {
      id: '1',
      name: 'Pizza Palace',
      cuisine: 'Italian, Pizza',
      rating: 4.8,
      deliveryTime: '20-30 min',
      image: '🍕',
      featured: true,
    },
    {
      id: '2',
      name: 'Sushi Express',
      cuisine: 'Japanese, Sushi',
      rating: 4.9,
      deliveryTime: '25-35 min',
      image: '🍣',
      featured: true,
    },
    {
      id: '3',
      name: 'Burger Barn',
      cuisine: 'American, Burgers',
      rating: 4.6,
      deliveryTime: '15-25 min',
      image: '🍔',
      featured: false,
    },
    {
      id: '4',
      name: 'Green Garden',
      cuisine: 'Healthy, Salads',
      rating: 4.7,
      deliveryTime: '20-30 min',
      image: '🥗',
      featured: true,
    },
    {
      id: '5',
      name: 'Taco Town',
      cuisine: 'Mexican, Tacos',
      rating: 4.5,
      deliveryTime: '25-35 min',
      image: '🌮',
      featured: false,
    },
    {
      id: '6',
      name: 'Fresh Mart',
      cuisine: 'Groceries, Fresh Produce',
      rating: 4.8,
      deliveryTime: '30-40 min',
      image: '🛒',
      featured: false,
    },
  ]

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-indigo-600">DailyLe</h1>
              <p className="text-sm text-gray-600">📍 Delivery to Your Location</p>
            </div>
            <div className="flex gap-3">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <span className="text-xl">👤</span>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 relative">
                <span className="text-xl">🛒</span>
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search for food, groceries, pharmacy..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex flex-col items-center min-w-[80px] px-4 py-3 rounded-lg transition-all ${
                  activeCategory === category.id
                    ? 'bg-indigo-100 text-indigo-600'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-2xl mb-1">{category.icon}</span>
                <span className="text-xs font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Featured Banner */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 mb-6 text-white">
          <h2 className="text-2xl font-bold mb-2">⚡ Free Delivery on First Order!</h2>
          <p className="text-indigo-100 mb-4">Use code: DAILY50 for 50% off</p>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition-colors">
            Order Now
          </button>
        </div>

        {/* Featured Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4">⭐ Featured Restaurants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants
              .filter(r => r.featured)
              .map((restaurant) => (
                <div
                  key={restaurant.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
                >
                  <div className="h-40 bg-gradient-to-br from-indigo-200 to-purple-200 flex items-center justify-center">
                    <span className="text-6xl">{restaurant.image}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1">
                        ⭐ {restaurant.rating}
                      </span>
                      <span className="text-gray-600">🕐 {restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* All Restaurants */}
        <section>
          <h2 className="text-xl font-bold mb-4">🍽️ All Restaurants & Stores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
              >
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <span className="text-6xl">{restaurant.image}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-1">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1">
                      ⭐ {restaurant.rating}
                    </span>
                    <span className="text-gray-600">🕐 {restaurant.deliveryTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="text-4xl mb-2 block">📦</span>
            <p className="font-semibold">Track Order</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="text-4xl mb-2 block">💳</span>
            <p className="font-semibold">Payment</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="text-4xl mb-2 block">🎁</span>
            <p className="font-semibold">Offers</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <span className="text-4xl mb-2 block">❤️</span>
            <p className="font-semibold">Favorites</p>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around py-3">
            <button className="flex flex-col items-center text-indigo-600">
              <span className="text-2xl mb-1">🏠</span>
              <span className="text-xs font-medium">Home</span>
            </button>
            <button className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
              <span className="text-2xl mb-1">🔍</span>
              <span className="text-xs font-medium">Search</span>
            </button>
            <button className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
              <span className="text-2xl mb-1">📦</span>
              <span className="text-xs font-medium">Orders</span>
            </button>
            <button className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
              <span className="text-2xl mb-1">👤</span>
              <span className="text-xs font-medium">Account</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Spacing for bottom nav */}
      <div className="h-20"></div>
    </div>
  )
}
