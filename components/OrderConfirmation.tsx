import React, { useState, useEffect } from 'react';
import type { CartItem } from '../types';
import { CheckIcon, ChefHatIcon, OvenIcon, ScooterIcon, HomeIcon } from './icons/TrackerIcons';

interface OrderTrackingProps {
  orderId: string;
  items: CartItem[];
  onNewOrder: () => void;
}

const statuses = [
  { name: 'Order Confirmed', icon: CheckIcon },
  { name: 'Preparing', icon: ChefHatIcon },
  { name: 'Baking', icon: OvenIcon },
  { name: 'Out for Delivery', icon: ScooterIcon },
  { name: 'Delivered', icon: HomeIcon },
];

export const OrderTracking: React.FC<OrderTrackingProps> = ({ orderId, items, onNewOrder }) => {
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    if (currentStatusIndex >= statuses.length - 1) return;

    const interval = setInterval(() => {
      setCurrentStatusIndex(prevIndex => {
        if (prevIndex < statuses.length - 1) {
          return prevIndex + 1;
        }
        clearInterval(interval);
        return prevIndex;
      });
    }, 5000); // Simulate status update every 5 seconds

    return () => clearInterval(interval);
  }, [currentStatusIndex]);

  const total = items.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  const taxes = total * 0.08;
  const finalTotal = total + taxes;

  return (
    <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold text-green-600">Your Order is on its Way!</h1>
            <p className="mt-4 text-lg text-gray-600">
                Track its progress below. Your order ID is: <span className="font-mono text-red-600 bg-red-100 p-1 rounded">{orderId}</span>
            </p>
        </div>

        {/* Order Tracker */}
        <div className="mt-12">
            <div className="flex items-center">
                {statuses.map((status, index) => (
                    <React.Fragment key={status.name}>
                        <div className="flex flex-col items-center text-center">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${index <= currentStatusIndex ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                <status.icon className="w-6 h-6" />
                            </div>
                            <p className={`mt-2 text-sm font-medium ${index <= currentStatusIndex ? 'text-green-600' : 'text-gray-500'}`}>{status.name}</p>
                        </div>
                        {index < statuses.length - 1 && (
                            <div className={`flex-1 h-1 ${index < currentStatusIndex ? 'bg-green-600' : 'bg-gray-200'}`}></div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>

        {currentStatusIndex === statuses.length - 1 && (
             <p className="mt-8 text-center text-2xl font-bold text-green-600 animate-pulse">Your pizza has been delivered. Enjoy!</p>
        )}

        <div className="mt-10 bg-white p-6 rounded-lg shadow-lg text-left">
            <h3 className="text-xl font-semibold text-gray-900 border-b pb-4">Order Summary</h3>
            <ul className="mt-4 space-y-4">
                {items.map(item => (
                    <li key={item.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <img src={item.pizza.imageUrl} alt={item.pizza.name} className="w-12 h-12 rounded-md object-cover" />
                            <div>
                                <p className="font-medium text-gray-900">{item.pizza.name} <span className="text-gray-500">x{item.quantity}</span></p>
                                <p className="text-sm text-gray-500">{item.size}</p>
                            </div>
                        </div>
                        <p className="font-medium">${(item.finalPrice * item.quantity).toFixed(2)}</p>
                    </li>
                ))}
            </ul>
            <div className="mt-6 border-t pt-4 space-y-2">
                 <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Taxes</span>
                    <span>${taxes.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 text-lg">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
        <div className="text-center">
            <button
            onClick={onNewOrder}
            className="mt-10 w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg"
            >
            Place Another Order
            </button>
        </div>
      </div>
    </main>
  );
};