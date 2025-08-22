import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { XIcon } from './icons/XIcon';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  const subtotal = cartItems.reduce((total, item) => {
    return total + item.finalPrice * item.quantity;
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length > 0) {
        onCheckout();
    } else {
        alert("Your cart is empty!");
    }
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-60 z-[99] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[100] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-heading"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 id="cart-heading" className="text-2xl font-bold text-gray-900">Your Cart</h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition"
              aria-label="Close cart"
            >
              <XIcon className="w-6 h-6" />
            </button>
          </div>
          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
              <p className="text-lg text-gray-500">Your cart is empty.</p>
               <button 
                onClick={onClose}
                className="mt-4 px-6 py-2 bg-red-600 text-white font-medium rounded-full hover:bg-red-700 transition-colors"
               >
                Keep Shopping
               </button>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-6">
              <ul className="-my-4 divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-start gap-4 py-4">
                    <img src={item.pizza.imageUrl} alt={item.pizza.name} className="w-20 h-20 rounded-md object-cover flex-shrink-0" />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-800">{item.pizza.name}</h3>
                      <p className="text-sm text-gray-500">{item.size}</p>
                      <p className="text-sm text-gray-500 truncate">{item.toppings.join(', ')}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center">
                            <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                            className="w-16 p-1 border border-gray-300 rounded-md text-center"
                            aria-label={`Quantity for ${item.pizza.name}`}
                            />
                            <button onClick={() => removeFromCart(item.id)} className="ml-3 text-xs text-gray-500 hover:text-red-600 transition">Remove</button>
                        </div>
                        <p className="text-red-600 font-bold">${item.finalPrice.toFixed(2)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {cartItems.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <p className="mt-1 text-sm text-gray-500">Taxes and shipping calculated at checkout.</p>
                <button
                    onClick={handleCheckout}
                    className="w-full mt-6 py-3 px-6 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg"
                >
                    Proceed to Checkout
                </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};