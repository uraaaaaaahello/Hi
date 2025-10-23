import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Home() {
  const slides = [
    {
      id: 1,
      title: "Start Your Morning Fresh",
      description: "Enjoy our signature hot coffees made with the finest roasted beans.",
      image: "https://t4.ftcdn.net/jpg/17/12/23/79/360_F_1712237989_yoa2H0vnuEPNsB6xCu2lSo1y9qqkMDpl.jpg",
    },
    {
      id: 2,
      title: "Chill With Iced Perfection",
      description: "Cool off with our iced coffees and smoothies, crafted to refresh your day.",
      image: "https://png.pngtree.com/background/20250103/original/pngtree-a-cup-of-coffee-on-saucer-with-beans-picture-image_15585539.jpg",
    },
    {
      id: 3,
      title: "Taste the Freshness",
      description: "Our fruit juices are freshly pressed daily, natural and full of vitamins.",
      image: "https://png.pngtree.com/background/20241125/original/pngtree-3d-rendering-of-a-stylish-coffee-shop-interior-picture-image_11382128.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [autoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, slides.length]);

  const nextSlide = () => setCurrent((current + 1) % slides.length);
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrent(index);

  return (
    <>
      <div className="max-w-full mx-auto">
        <div className="relative overflow-hidden">
          {/* Slides */}
          <div className="relative h-96 md:h-[760px]">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  index === current ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Background Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

                {/* Text + Overlay Image */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                  {/* Optional overlay image */}
                  {/* <img
                    src={slide.overlayImg}
                    alt="Decorative"
                    className="w-20 h-20 mb-4 opacity-90 drop-shadow-lg"
                  /> */}
                  <h1 className="text-3xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mb-8">
                    {slide.description}
                  </p>

                  <div className="flex flex-wrap justify-center gap-4">
                    <Link
                      to="/menu"
                      className="text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 hover:text-black transition"
                    >
                      View Menu
                    </Link>
                    <Link
                      to="/shop"
                      className="text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-10 transition"
            aria-label="Previous slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-10 transition"
            aria-label="Next slide"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === current ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      
    <section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-12 text-amber-700">
      Why Choose Us
    </h2>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* ☕ Hot Drinks */}
      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img
          src="/src/assets/Brown Sugar.jpg"
          alt="Hot Drinks"
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Hot Drinks</h3>
          <p className="text-gray-200 text-sm">
            Enjoy rich and creamy coffees, brewed to perfection for your perfect cozy moment.
          </p>
        </div>
      </div>

      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img
          src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
          alt="Iced Drinks"
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Iced Drinks</h3>
          <p className="text-gray-200 text-sm">
            Stay refreshed with our iced coffees, smoothies, and cold brews — cool and energizing.
          </p>
        </div>
      </div>

      {/* 🍓 Fruit Juice */}
      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img
          src="/src/assets/Avocado Juice.jpg"
          alt="Fruit Juice"
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Fruit Juice</h3>
          <p className="text-gray-200 text-sm">
            Freshly pressed fruit juices full of flavor, vitamins, and natural sweetness — made daily.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>




      {/* CTA Section */}
      <section className="relative py-20 bg-cover bg-center text-white" 
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80')`,
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

  {/* Content */}
  <div className="relative container mx-auto px-6 text-center">
    <h2 className="text-5xl font-bold mb-6 text-amber-400 drop-shadow-md">
      Ready for Your Perfect Brew?
    </h2>
    <p className="text-lg md:text-xl mb-10 text-gray-200 max-w-2xl mx-auto leading-relaxed">
      Step into a cozy world of rich aroma, smooth blends, and handcrafted coffee.  
      Your table — and your moment — are waiting for you.
    </p>

    <Link
      to="/contact"
      className="inline-block bg-amber-500 hover:bg-amber-600 text-white px-10 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105 hover:shadow-amber-500/30"
    >
      Contact Us
    </Link>
  </div>
</section>

    </div>
    </>
  )
}