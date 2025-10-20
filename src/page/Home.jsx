import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react';

export default function Home() {
    const slides = [
    {
      id: 1,


      image: "https://images.squarespace-cdn.com/content/v1/584f6bbef5e23149e5522201/6a9a5013-dc1d-4d18-83ef-f3fbdaf62dc4/Q+Courses+Launch_Horizontal+ENG.png"
    },
    {
      id: 2,
    

      image: "https://scontent.fpnh5-3.fna.fbcdn.net/v/t39.30808-6/504525384_4106178416337733_7269126783116441615_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeGUFSnF-cbZC8v7NerSvZFKZPoSi4JbLqVk-hKLglsupTBcyA4OJi2JQ-QZtGgAPjUJHnsIJcV6xmwXhnGdHAGj&_nc_ohc=7aWTJebW_JQQ7kNvwFz8k6_&_nc_oc=AdkywIEnSfPWF2F2vPGPhNgkQCuFCK_X-Y9FI533AD_Ql7Njm-eeLzdc6P2rwjxb3KU&_nc_zt=23&_nc_ht=scontent.fpnh5-3.fna&_nc_gid=FTBUjGZb4HKk9ncqQ6QCng&oh=00_AfcE6L4TJDE-vDapyFoTEYICKPk62KXkJ9kAaSfrczXbpw&oe=68F1B35A"
    },
    {
      id: 3,

      image: "https://scontent.fpnh5-1.fna.fbcdn.net/v/t39.30808-6/484850155_950972003851733_4694915351315261968_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeHYA2N2pw43K0dzGdOuLx-N3ouboXEi2bzei5uhcSLZvCk8LobhJPspdbM58u30XVBF3oXS354Y7HXya3IC3v59&_nc_ohc=1eUIHfY0GKIQ7kNvwFrQiSW&_nc_oc=AdkLHQtdGrD52apCeqo1lIe_nSA-NSRRo2ULJBCTDmIkrQn1pn-DdElOZIBLeTYHQqw&_nc_zt=23&_nc_ht=scontent.fpnh5-1.fna&_nc_gid=Ag2zIdCuuAWSENthlDPMpA&oh=00_AfdK1dswvjkyfJOa1Z8PQDSzeivIo19cMfNYOxb8Gu16Lw&oe=68F1CF22"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [autoPlay] = useState(true);

  // Auto-advance slides
  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoPlay, slides.length]);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <>
     <div className="max-w-full mx-auto">
      <div className="relative overflow-hidden ">
        {/* Slides */}
        <div className="relative h-96 md:h-[750px]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === current ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className=" absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
    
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
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === current ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>



        {/* Auto-play toggle */}
        <button
          className="absolute top-0 mt-40 min-h-screen w-full flex place-content-center items-center"
        >
        <div className=" absolute w-full container mx-auto  mb-3 text-center">
            {/* <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Welcome to Our Restaurant
            </h1> */}
            {/* <p className="text-xl md:text-2xl mb-8">
              Experience the finest dining with our exquisite menu
            </p> */}
            <div className="space-x-4">
              <Link
                to="/menu"
                className="  text-white inline-block bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 hover:text-primary transition"
              >
                View Menu
              </Link>
              <Link
                to="/shop"
                className="inline-block bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition"
              >
                Order Now
              </Link>
            </div>
          </div>
        </button>
      </div>
    </div>
    <div>
      {/* Hero Section */}
      

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-xl font-semibold mb-2">Quality Food</h3>
              <p className="text-gray-600">
                Fresh ingredients prepared by expert chefs
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Fast Service</h3>
              <p className="text-gray-600">
                Quick and efficient service for your convenience
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">💝</div>
              <h3 className="text-xl font-semibold mb-2">Made with Love</h3>
              <p className="text-gray-600">
                Every dish is crafted with passion and care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Dine?</h2>
          <p className="text-xl mb-8">Join us for an unforgettable culinary experience</p>
          <Link
            to="/contact"
            className="inline-block bg-primary hover:bg-amber-600 px-8 py-3 rounded-lg font-semibold transition"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
    </>
  )
}