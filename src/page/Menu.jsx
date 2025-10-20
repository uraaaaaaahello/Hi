import ProductCard from '../components/ProductCard'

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
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      name: 'Iced Mocha',
      description: 'Espresso, chocolate, and milk served over ice.',
      price: 4.25,
      image: 'https://images.unsplash.com/photo-1523942839745-7848d4a8266c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      name: 'Cold Brew',
      description: 'Slow-steeped coffee served cold and smooth.',
      price: 3.75,
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 6,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 7,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 8,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 9,
      name: 'Iced Latte',
      description: 'Chilled espresso over ice with cold milk.',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    },
  ];

  // 🍹 Fruit Juice
  const fruitJuices = [
    {
      id: 1,
      name: 'Mango Juice',
      description: 'Fresh mango blended into a sweet tropical drink.',
      price: 2.50,
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      name: 'Orange Juice',
      description: 'Freshly squeezed orange juice full of vitamin C.',
      price: 2.25,
      image: 'https://images.unsplash.com/photo-1613470209163-8f3d646c8bd1?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 6,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 7,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 8,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 9,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 10,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
     {
      id: 11,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
     {
      id: 12,
      name: 'Strawberry Juice',
      description: 'Refreshing strawberry juice made from fresh berries.',
      price: 2.75,
      image: 'https://images.unsplash.com/photo-1621707197330-1c8b49f89dc0?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <h1 className="text-4xl font-bold text-center mb-4 text-amber-700">Our Menu</h1>
        <p className="text-center text-gray-600 mb-12">
          Discover our delicious selection of drinks and juices
        </p>

        {/* ☕ Hot Drinks Section */}
        <div className="mb-16">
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
        <div className="mb-16">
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
        <div>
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
