import React from 'react';
import { ChefHat, Quote, Leaf, Clock, MapPin } from 'lucide-react';

// Custom Tailwind config to define the 'primary' color used in the component
const tailwindConfig = {
  theme: {
    extend: {
      colors: {
        primary: '#C53030', // Warm burgundy/red for a restaurant theme
        primary_light: '#FEE2E2',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
};

// Apply the custom config
if (typeof tailwind !== 'undefined') {
  tailwind.config = tailwindConfig;
}

// Main App component
export default function App() {
  const [showChefBio, setShowChefBio] = React.useState(false);

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-extrabold text-center mb-12 text-gray-800 tracking-tight">
          <span className="text-primary">About</span> Our Restaurant
        </h1>
        
        <div className="max-w-4xl mx-auto">
          
          {/* Our Story Section */}
          <div className="bg-white border-l-4 border-primary rounded-xl shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4 flex items-center text-primary">
              <Quote className="w-6 h-6 mr-3" /> Our Story
            </h2>
            
            {/* Image with Fade-in Animation */}
            <div className="mb-6 overflow-hidden rounded-lg shadow-md animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                <img 
                    src="https://cdn.pixabay.com/photo/2024/06/01/00/29/coffee-8801300_640.jpg" 
                    alt="People enjoying coffee at a cafe" 
                    className="w-full h-130 object-cover object-center"
                />
            </div>

            <p className="text-gray-700 leading-relaxed mb-4 border-b pb-4 border-gray-200">
              Welcome to our restaurant, where passion for food meets exceptional service. 
              Since our founding, we've been dedicated to creating memorable dining experiences 
              for our guests using only the finest, **locally-sourced ingredients**.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our team of talented chefs brings years of culinary expertise to every dish, 
              combining traditional techniques with innovative flavors to create a menu that 
              delights and surprises.
            </p>
          </div>

          {/* Mission & Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
              <h3 className="text-xl font-bold mb-3 text-primary flex items-center">
                <Leaf className="w-5 h-5 mr-2" /> Our Mission
              </h3>
              <p className="text-gray-700">
                To provide an exceptional dining experience that brings people together 
                through delicious food, warm hospitality, and a welcoming atmosphere.
              </p>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
              <h3 className="text-xl font-bold mb-3 text-primary flex items-center">
                <ChefHat className="w-5 h-5 mr-2" /> Our Values
              </h3>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-center">
                  <span className="text-primary mr-2 font-bold">✓</span> Quality ingredients
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2 font-bold">✓</span> Exceptional service
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2 font-bold">✓</span> Community focus
                </li>
                <li className="flex items-center">
                  <span className="text-primary mr-2 font-bold">✓</span> Sustainability
                </li>
              </ul>
            </div>
          </div>
          
          {/* Action and Conditional Logic Section */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setShowChefBio(prev => !prev)} // Toggles the state
              className={`
                btn py-3 px-8 text-lg font-semibold rounded-full shadow-lg transition duration-300
                ${showChefBio 
                    ? 'bg-white hover:bg-gray-400' 
                    : 'bg-primary hover:bg-red-600'}
                text-black
              `}
            >
              {showChefBio ? 'Hide Chef Bio' : 'Meet Our Head Chef'}
            </button>
          </div>

          {showChefBio && (
            <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-primary mt-8 animate-in fade-in duration-500">
              <h2 className="text-3xl font-bold mb-4 text-gray flex items-center justify-center">
                <ChefHat className="w-8 h-8 mr-3"/> Head Chef: Anya Sharma
              </h2>
              <div className="text-center space-y-4 text-gray-700">
                <p>
                  Chef Anya, a graduate of Le Cordon Bleu, leads our culinary team. 
                  She specializes in modern European cuisine with an Asian twist, drawing inspiration 
                  from her travels across Southeast Asia. She believes that the best food 
                  is made with passion and simplicity.
                </p>
                <div className="flex justify-center items-center space-x-6 pt-4 text-sm text-gray-500">
                    <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1"/> Joined: 2018
                    </span>
                    <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1"/> Expertise: Fusion Cuisine
                    </span>
                </div>
              </div>
            </div>
          )}

          {/* Call to Action Section (Original Footer) */}
          <div className="text-red rounded-xl p-8 text-center shadow-lg mt-12">
            <h3 className="text-3xl font-bold mb-4">Join Us Today</h3>
            <p className="mb-6 text-lg">
              Experience the difference that passion and quality make. 
              We look forward to serving you!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
