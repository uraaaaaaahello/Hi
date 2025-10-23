import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Search, ShoppingCart, X } from 'lucide-react'
import BrownLogo from '../assets/BrownLogo.png'

const products = [
  { id: 1, name: 'Espresso', price: 3.50, category: 'Coffee' },
  { id: 2, name: 'Cappuccino', price: 4.50, category: 'Coffee' },
  { id: 3, name: 'Latte', price: 4.00, category: 'Coffee' },
  { id: 4, name: 'Mocha', price: 5.00, category: 'Coffee' },
  { id: 5, name: 'Americano', price: 3.00, category: 'Coffee' },
  { id: 6, name: 'Croissant', price: 3.50, category: 'Pastry' },
  { id: 7, name: 'Muffin', price: 3.00, category: 'Pastry' },
  { id: 8, name: 'Bagel', price: 2.50, category: 'Pastry' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartCount] = useState(2)

  const filteredProducts = searchQuery
    ? products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const handleMenuClick = () => {
    setIsOpen(false)
    setShowSearch(false)
    setSearchQuery('')
  }

  return (
    <header className="bg-gradient-to-b from-[#fff8f0] to-[#f9e7d2] shadow-[0_4px_10px_rgba(0,0,0,0.1)] sticky top-0 z-50 backdrop-blur-md">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* ☕ Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 transform transition hover:scale-105 hover:drop-shadow-[0_3px_6px_rgba(191,120,39,0.3)]"
        >
          <img
            src={BrownLogo}
            alt="Brown Logo"
            className="h-[60px] w-[60px] drop-shadow-[0_3px_5px_rgba(0,0,0,0.2)]"
          />
          <h1 className="text-3xl font-extrabold text-amber-700 tracking-wider drop-shadow-[1px_1px_1px_rgba(0,0,0,0.2)]">
            BROWN
          </h1>
        </Link>

        {/* 🧭 Desktop Menu */}
        <ul className="hidden md:flex space-x-10">
          {['Home', 'Menu', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <Link
                to={`/${item.toLowerCase()}`}
                onClick={handleMenuClick}
                className="relative text-gray-800 font-semibold hover:text-amber-700 transition group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-600 rounded-full transition-all duration-300 group-hover:w-full shadow-[0_1px_4px_rgba(191,120,39,0.6)]"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* 🔍 Search + Cart */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white font-semibold rounded-full 
                       shadow-[0_4px_0_rgba(191,120,39,0.6)] hover:shadow-[0_2px_0_rgba(191,120,39,0.6)]
                       active:translate-y-[2px] transition-all duration-200"
          >
            <Search size={18} />
            Search
          </button>

          <Link to="/card" className="relative group transform transition hover:scale-110">
            <ShoppingCart className="w-7 h-7 text-gray-800 group-hover:text-amber-600 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold px-2 py-[1px] rounded-full shadow-[0_2px_5px_rgba(0,0,0,0.3)]">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-800 focus:outline-none text-2xl hover:scale-110 transition"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* 🔍 Search Bar */}
      {showSearch && (
        <div className="bg-[#fff8f0] border-t border-amber-200 shadow-inner py-4 px-6 animate-fade-in-down z-50 relative">
          <div className="container mx-auto flex items-center gap-3 relative">
            <Search className="text-amber-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee, drinks, or desserts..."
              className="w-full bg-transparent border-b border-amber-400 focus:outline-none text-gray-800 text-lg px-2 placeholder-gray-400"
              autoFocus
            />
            <button
              onClick={() => { setShowSearch(false); setSearchQuery('') }}
              className="text-gray-600 hover:text-amber-600 transition"
            >
              <X size={22} />
            </button>
          </div>

          {/* Search Results Dropdown */}
          {searchQuery && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 max-h-80 overflow-y-auto z-50">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-800">{product.name}</h4>
                      <p className="text-sm text-gray-500">{product.category}</p>
                    </div>
                    <span className="text-amber-600 font-bold">${product.price.toFixed(2)}</span>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-gray-500">No products found</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 🔽 Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-[#fff8f0] border-t border-gray-300 shadow-[inset_0_2px_6px_rgba(0,0,0,0.1)] z-50">
          {['Home', 'Menu', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <Link
                to={`/${item.toLowerCase()}`}
                onClick={handleMenuClick}
                className="block px-6 py-3 text-gray-700 hover:bg-amber-100 hover:text-amber-700 font-semibold transition"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
