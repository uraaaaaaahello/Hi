import ProductCard from './Card'

export default function Menu() {
  // ☕ Hot Drinks
  const hotDrinks = [
    {
      id: 1,
      name: 'Hot Americano',
      description: 'Strong espresso with hot water for a bold flavor.',
      price: 2.99,
      image: '/src/assets/Hot Americano.jpg',
    },
    {
      id: 2,
      name: 'Hot Latte',
      description: 'Smooth espresso with steamed milk and foam.',
      price: 3.49,
      image: '/src/assets/Hot Latte.jpg',
    },
    {
      id: 3,
      name: 'Cappuccino',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: '/src/assets/Cappuccino-removebg-preview.png',
    },
    {
      id: 4,
      name: 'Caffe Misto',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: 'https://starbucks-menus.com/wp-content/uploads/2025/02/Starbucks-Cappuccino.webp',
    },
    {
      id: 5,
      name: 'Hot Matcha',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: '/src/assets/Hot Matcha.png',
    },
    {
      id: 6,
      name: 'White Chocolate Mocha',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: '/src/assets/White Chocolate.jpg',
    },
    {
      id: 7,
      name: 'Hot Chocolate',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: 'https://static.vecteezy.com/system/resources/thumbnails/031/112/845/small/ai-generated-hot-chocolate-drink-in-a-mug-free-png.png',
    },
    {
      id: 8,
      name: 'Caramel Macchiato',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: '/src/assets/Caramel Macchiato.png',
    },
    {
      id: 9,
      name: 'Espresso Macchiato',
      description: 'Classic espresso drink with frothy milk foam.',
      price: 3.25,
      image: '/src/assets/Espresso Macchiato.jpg',
    },
  ];

  // ❄ Iced Drinks
  const icedDrinks = [
    {
      id: 1,
      name: 'Ice Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Ice Latte.jpg',
    },
    {
      id: 2,
      name: 'Cream Protein',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Cream Protein Brew.jpg',
    },
    {
      id: 3,
      name: 'Raspberry Cream',
      description: 'Espresso, chocolate, and milk served over ice.',
      price: 4.25,
      image: '/src/assets/Raspberry Cream.jpg',
    },
    {
      id: 4,
      name: 'Matcha Latte',
      description: 'Slow-steeped coffee served cold and smooth.',
      price: 3.75,
      image: '/src/assets/Matcha Latte.jpg',
    },
    {
      id: 5,
      name: 'Vanilla Sweet Cream',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Vanilla Sweet Cream.jpg',
    },
    {
      id: 6,
      name: 'Brown Sugar',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Brown Sugar.jpg',
    },
    {
      id: 7,
      name: 'Ice Chocolate',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Ice Chocolate.jpg',
    },
    {
      id: 8,
      name: 'Caramel Macchiato',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Ice Caramel Macchiato.jpg',
    },
    {
      id: 9,
      name: 'Pecan Crunch Oatmilk Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: '/src/assets/Pecan Crunch Oatmilk Latte.jpg',
    },
  ];

  // 🍹 Fruit Juice
  const fruitJuices = [
    {
      id: 1,
      name: 'Mango Juice',
      description: 'Fresh mango blended into a sweet tropical drink.',
      price: 2.50,
      image: '/src/assets/Mango Juice.jpg',
    },
    {
      id: 2,
      name: 'Orange Juice',
      description: 'Freshly squeezed orange juice full of vitamin C.',
      price: 2.25,
      image: '/src/assets/Orange Juice.png',
    },
    {
      id: 3,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Strawberry Juice.jpg',
    },
    {
      id: 4,
      name: 'Apple Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Apple Juice.jpg',
    },
    {
      id: 5,
      name: 'Grape Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Grape Juice.jpg',
    },
    {
      id: 6,
      name: 'Banana Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Banana Juice.jpg',
    },
    {
      id: 7,
      name: 'Papaya Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Papaya Juice.jpg',
    },
    {
      id: 8,
      name: 'Watermelon Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Watermelon Juice.jpg',
    },
    {
      id: 9,
      name: 'Pineapple Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Pineapple Juice.jpg',
    },
    {
      id: 10,
      name: 'Kiwi Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Kiwi Juice.jpg',
    },
     {
      id: 11,
      name: 'Blueberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Blueberry Juice.jpg',
    },
     {
      id: 12,
      name: 'Avocado Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: '/src/assets/Avocado Juice.jpg',
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">

        {/* 🖼️ Image Banner Above Menu */}
        <div className="mb-10">
          <img
            src="https://wallpapers.com/images/hd/cafe-background-rll3lds8bkk01nim.jpg" // ← change to your actual image path
            alt="Coffee and Drinks Menu"
            className=" w-full h-64 md:h-120 object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Page Header */}
        <h1 className="text-4xl font-bold text-center mb-4 text-amber-700">Our Menu</h1>
        <p className="text-center text-gray-600 mb-12">
          Discover our delicious selection of drinks and juices
        </p>

        {/* 🔽 3 Buttons to Scroll to Sections */}
        <div className="flex justify-center gap-6 mb-16">
          <a
            href="#hot-drinks"
            className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-3 rounded-lg shadow-md transition"
          >
            Hot Drinks
          </a>
          <a
            href="#iced-drinks"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition"
          >
            Iced Drinks
          </a>
          <a
            href="#fruit-juice"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-md transition"
          >
            Fruit Juice
          </a>
        </div>

        {/* ☕ Hot Drinks Section */}
        <div id="hot-drinks" className="mb-16 scroll-mt-20">
          <h2 className="text-2xl font-semibold text-center text-amber-700 mb-8">
            ☕ Hot Drinks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hotDrinks.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>

        {/* ❄ Iced Drinks Section */}
        <div id="iced-drinks" className="mb-16 scroll-mt-20">
          <h2 className="text-2xl font-semibold text-center text-amber-700 mb-8">
            ❄ Iced Drinks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {icedDrinks.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>

        {/* 🍹 Fruit Juice Section */}
        <div id="fruit-juice" className="scroll-mt-20">
          <h2 className="text-2xl font-semibold text-center text-amber-700 mb-8">
            🍹 Fruit Juice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fruitJuices.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
