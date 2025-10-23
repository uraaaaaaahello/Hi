import React, { useState } from 'react';

// You would typically have a more complex state management, 
// but for this example, we'll use local state.

const CardContext = () => {
  // 💡 State for a list of items (price, quantity, name)
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', price: '', quantity: '' });

  // 💡 Constants for basic calculation logic
  const TAX_RATE = 0.08; // 8% tax rate

  // --- Calculation Logic ---

  // 1. Calculate the cost for each item
  const calculateItemCost = (price, quantity) => {
    const p = parseFloat(price) || 0;
    const q = parseInt(quantity) || 0;
    return p * q;
  };

  // 2. Calculate the Subtotal
  const subtotal = items.reduce((sum, item) => 
    sum + calculateItemCost(item.price, item.quantity), 0
  );

  // 3. Calculate Tax
  const tax = subtotal * TAX_RATE;

  // 4. Calculate the Final Total
  const total = subtotal + tax;

  // --- Event Handlers ---
  
  const handleInputChange = (e) => {
    setNewItem({
      ...newItem,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (newItem.name && newItem.price && newItem.quantity) {
      setItems([...items, newItem]);
      setNewItem({ name: '', price: '', quantity: '' }); // Reset input fields
    }
  };

  // --- Helper for formatting numbers to currency ---
  const formatCurrency = (amount) => {
    return amount.toFixed(2);
  };

  // -------------------------------------------------------------------
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b-4 border-indigo-500 pb-2">
        🛒 Shopping Calculator
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* ===================================================================
            SECTION 1: THE BIG PICTURE (SUMMARY) - Takes 1/3 of the screen
        =================================================================== */}
        <div className="md:col-span-1">
          <div className="bg-indigo-600 text-white rounded-xl shadow-2xl p-6 sticky top-8">
            <h2 className="text-3xl font-bold mb-4 border-b border-indigo-400 pb-2">
              The Big Picture 🖼️
            </h2>
            
            <div className="space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between items-center text-xl">
                <span>Subtotal:</span>
                <span className="font-semibold">${formatCurrency(subtotal)}</span>
              </div>
              
              {/* Tax */}
              <div className="flex justify-between items-center text-xl">
                <span>Tax ({TAX_RATE * 100}%):</span>
                <span className="font-semibold">${formatCurrency(tax)}</span>
              </div>
              
              {/* TOTAL */}
              <div className="pt-4 border-t border-indigo-400">
                <div className="flex justify-between items-center text-4xl font-extrabold">
                  <span>TOTAL:</span>
                  <span>${formatCurrency(total)}</span>
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-sm text-indigo-200">
                *Taxes calculated based on current Subtotal.
            </p>
          </div>
        </div>

        {/* ===================================================================
            SECTION 2: ITEM CALCULATION AREA - Takes 2/3 of the screen
        =================================================================== */}
        <div className="md:col-span-2">
          
          {/* --- Item Input Form --- */}
          <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Add a New Item</h3>
            <form onSubmit={handleAddItem} className="grid grid-cols-4 gap-4 items-end">
              
              <input
                type="text"
                name="name"
                value={newItem.name}
                onChange={handleInputChange}
                placeholder="Item Name"
                className="col-span-4 sm:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
              
              <input
                type="number"
                name="price"
                value={newItem.price}
                onChange={handleInputChange}
                placeholder="Price ($)"
                min="0.01"
                step="0.01"
                className="col-span-2 sm:col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
              
              <input
                type="number"
                name="quantity"
                value={newItem.quantity}
                onChange={handleInputChange}
                placeholder="Qty"
                min="1"
                step="1"
                className="col-span-2 sm:col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                required
              />

              <button
                type="submit"
                className="col-span-4 bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition duration-150 ease-in-out"
              >
                + Add Item
              </button>
            </form>
          </div>

          {/* --- Item List --- */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Item List ({items.length})</h3>
            
            {items.length === 0 ? (
              <p className="text-gray-500 italic p-4 text-center">
                Add items above to start calculating!
              </p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {items.map((item, index) => (
                  <li key={index} className="flex justify-between items-center py-4">
                    
                    {/* Item Details */}
                    <div className="flex flex-col">
                      <span className="text-lg font-medium text-gray-900">{item.name}</span>
                      <span className="text-sm text-gray-500">
                        ${formatCurrency(item.price)} x {item.quantity}
                      </span>
                    </div>

                    {/* Calculated Cost */}
                    <div className="text-xl font-bold text-indigo-700">
                      ${formatCurrency(calculateItemCost(item.price, item.quantity))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
        </div>

      </div>
    </div>
  );
};

export default CardContext;