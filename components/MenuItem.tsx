import React from 'react';
import type { Pizza } from '../types';

interface MenuItemProps {
  pizza: Pizza;
  onCustomize: (pizza: Pizza) => void;
}

export const MenuItem: React.FC<MenuItemProps> = ({ pizza, onCustomize }) => {

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col">
      <img className="h-56 w-full object-cover" src={pizza.imageUrl} alt={pizza.name} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-gray-900">{pizza.name}</h3>
        <p className="mt-2 text-gray-600 flex-grow">{pizza.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">From <span className="text-red-600">${pizza.price.toFixed(2)}</span></span>
          <button 
            onClick={() => onCustomize(pizza)}
            className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-full hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
};