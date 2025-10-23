import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">
          {/* ☕ Logo & Description */}
         <div className="relative">
  {/* Decorative underline */}
  <h3 className="text-4xl font-bold mb-4 text-amber-500 tracking-wide relative inline-block">
    Coffee <span className="text-white">& Co.</span>
    <span className="absolute left-0 -bottom-2 w-1/2 h-1 bg-amber-500 rounded-full"></span>
  </h3>

  {/* Brand tagline */}
  <p className="text-gray-400 leading-relaxed text-base mt-4 max-w-sm">
    Brewed with <span className="text-amber-400 font-medium">passion</span>, served with <span className="text-amber-400 font-medium">love</span>.<br />
    Freshly roasted coffee & vibrant juices daily — crafted for your perfect moment.
  </p>

  {/* Optional coffee bean accent */}
  <div className="mt-5 flex items-center space-x-2 text-amber-500">
    <span className="text-2xl">☕</span>
    <span className="text-gray-400 italic">“Sip the warmth, feel the comfort.”</span>
  </div>
</div>


          {/* 🔗 Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-5 border-b border-amber-500 inline-block pb-1">
              Quick Links
            </h4>
            <ul className="space-y-3 mt-4">
              {[
                { name: 'Home', path: '/home' },
                { name: 'Menu', path: '/menu' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
              ].map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.path}
                    className="flex items-center space-x-2 text-gray-400 hover:text-amber-400 transition"
                  >
                    <span className="h-1 w-1 bg-amber-400 rounded-full"></span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 📍 Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-5 border-b border-amber-500 inline-block pb-1">
              Contact Info
            </h4>
            <ul className="space-y-3 text-gray-400 mt-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-amber-500 w-5 h-5 mt-1" />
                <span>123 Coffee Street, Phnom Penh, Cambodia</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-amber-500 w-5 h-5" />
                <span>(+855) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-amber-500 w-5 h-5" />
                <span>info@coffeeandco.com</span>
              </li>
            </ul>
          </div>

          {/* 🌐 Social Icons */}
          <div className="md:text-right text-center">
            <h4 className="text-lg font-semibold mb-5 border-b border-amber-500 inline-block pb-1 mr-10">
              Follow Us
            </h4>
            <div className="flex md:justify-end justify-center space-x-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2] hover:bg-[#145db8] text-white p-3 rounded-full transition transform hover:scale-110"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1DA1F2] hover:bg-[#0c85d0] text-white p-3 rounded-full transition transform hover:scale-110"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 text-white p-3 rounded-full transition transform hover:scale-110"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* 🧾 Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} <span className="text-amber-400 font-semibold">Coffee & Co.</span> — All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
