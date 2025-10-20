import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Search, X } from 'lucide-react'
import BrownLogo from '../assets/BrownLogo.png'

// Sample products data - you can move this to a separate file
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

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProducts = searchQuery
    ? products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-primary flex gap-2 place-content-center items-center">
            <img className='h-[60px] w-[60px]' src={BrownLogo} alt="logo" />
            BROEWN
          </Link>
 
          {/* Desktop menu */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary transition font-bold">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="text-gray-700 hover:text-primary transition font-bold">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-700 hover:text-primary transition font-bold">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-gray-700 hover:text-primary transition font-bold">
                Contact
              </Link>
            </li>
          </ul>

          {/* Search Button */}
          <div className="flex items-center gap-4  w-[200px]   border-gray-500 rounded-2xl  border-1 ">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary text-black rounded-lg hover:bg-primary/90 transition"
            >
              <Search size={20} />
              Search
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-700 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Search Bar Section */}
        {showSearch && (
          <div className="mt-4 relative">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-3 pr-10 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary transition"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>

            {/* Search Results Cards */}
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl max-h-96 overflow-y-auto border border-gray-200">
                {filteredProducts.length > 0 ? (
                  <div className="p-2">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition"
                      >
                        <div>
                          <h4 className="font-semibold text-gray-800">{product.name}</h4>
                          <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                        <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-gray-500">
                    No products found
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mobile menu */}
        {isOpen && (
          <ul className="md:hidden mt-4 space-y-2 pb-4">
            <li>
              <button
                onClick={() => {
                  setShowSearch(!showSearch)
                  setIsOpen(false)
                }}
                className="w-full text-left flex items-center gap-2 text-gray-700 hover:text-primary transition py-2"
              >
                <Search size={20} />
                Search
              </button>
            </li>
            <li>
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition py-2"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/menu"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition py-2"
              >
                Menu
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition py-2"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition py-2"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block text-gray-700 hover:text-primary transition py-2"
              >
                Contact
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  )
}