import React, { useState, useMemo, useContext } from 'react';
import { Modal } from './Modal';
import { CartContext } from '../contexts/CartContext';
import { EXTRA_TOPPINGS, SIZE_MULTIPLIERS } from '../constants';
import type { Pizza, PizzaSize, Topping } from '../types';

interface PizzaCustomizationModalProps {
  pizza: Pizza;
  onClose: () => void;
  onAddToCart: () => void;
}

export const PizzaCustomizationModal: React.FC<PizzaCustomizationModalProps> = ({ pizza, onClose, onAddToCart }) => {
  const { addToCart } = useContext(CartContext);
  const [size, setSize] = useState<PizzaSize>('Medium');
  const [selectedToppings, setSelectedToppings] = useState<string[]>(pizza.ingredients);

  const availableExtraToppings = useMemo(() => {
    return EXTRA_TOPPINGS.filter(t => !pizza.ingredients.includes(t.name));
  }, [pizza.ingredients]);

  const finalPrice = useMemo(() => {
    const basePrice = pizza.price;
    const sizeMultiplier = SIZE_MULTIPLIERS[size];
    
    const toppingsPrice = selectedToppings.reduce((total, toppingName) => {
        const toppingData = EXTRA_TOPPINGS.find(t => t.name === toppingName);
        // Only add price for toppings that are not part of the base recipe
        if (toppingData && !pizza.ingredients.includes(toppingName)) {
            return total + toppingData.price;
        }
        return total;
    }, 0);

    return (basePrice * sizeMultiplier) + toppingsPrice;
  }, [pizza, size, selectedToppings]);

  const handleToppingChange = (toppingName: string, isChecked: boolean) => {
    setSelectedToppings(prev => {
      if (isChecked) {
        return [...prev, toppingName];
      } else {
        return prev.filter(t => t !== toppingName);
      }
    });
  };

  const handleAddToCart = () => {
    addToCart({
      pizza,
      size,
      toppings: selectedToppings,
      finalPrice,
    });
    onAddToCart();
  };

  return (
    <Modal onClose={onClose}>
      <img src={pizza.imageUrl} alt={pizza.name} className="w-full h-64 object-cover rounded-t-lg" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900">{pizza.name}</h3>
        <p className="mt-2 text-gray-600">{pizza.description}</p>
        
        {/* Size Selection */}
        <div className="mt-6">
          <h4 className="font-semibold text-lg text-gray-800">Size</h4>
          <div className="mt-2 flex gap-2">
            {(Object.keys(SIZE_MULTIPLIERS) as PizzaSize[]).map(s => (
              <button 
                key={s}
                onClick={() => setSize(s)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${size === s ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        {/* Toppings Selection */}
        <div className="mt-6">
          <h4 className="font-semibold text-lg text-gray-800">Toppings</h4>
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 max-h-40 overflow-y-auto pr-2">
            {EXTRA_TOPPINGS.map(topping => (
              <label key={topping.name} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={selectedToppings.includes(topping.name)}
                  onChange={(e) => handleToppingChange(topping.name, e.target.checked)}
                  className="h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  disabled={pizza.ingredients.includes(topping.name)}
                />
                <span className="text-gray-700">{topping.name}</span>
                {!pizza.ingredients.includes(topping.name) && <span className="text-gray-500 text-xs">+${topping.price.toFixed(2)}</span>}
              </label>
            ))}
          </div>
        </div>

        {/* Add to Cart Footer */}
        <div className="mt-8 pt-6 border-t flex items-center justify-between">
          <span className="text-3xl font-bold text-red-600">${finalPrice.toFixed(2)}</span>
          <button 
            onClick={handleAddToCart}
            className="px-6 py-3 bg-green-600 text-white text-base font-medium rounded-full hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors shadow-lg transform hover:scale-105"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Modal>
  );
};