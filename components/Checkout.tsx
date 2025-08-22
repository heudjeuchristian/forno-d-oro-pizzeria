import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import type { CartItem } from '../types';

interface CheckoutProps {
    onPlaceOrder: (items: CartItem[]) => void;
    onBackToHome: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ onPlaceOrder, onBackToHome }) => {
    const { cartItems, clearCart } = useContext(CartContext);
    
    const subtotal = cartItems.reduce((total, item) => total + item.finalPrice * item.quantity, 0);
    const taxes = subtotal * 0.08; // 8% tax
    const total = subtotal + taxes;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onPlaceOrder(cartItems);
        clearCart();
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900">Your cart is empty!</h2>
                <p className="mt-4 text-lg text-gray-600">You can't check out without some delicious pizza.</p>
                <button
                    onClick={onBackToHome}
                    className="mt-6 w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg"
                >
                    Back to Menu
                </button>
            </div>
        )
    }

    return (
        <main className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-12">Checkout</h1>
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
                    {/* Order Summary */}
                    <div className="mb-12 lg:mb-0">
                        <h2 className="text-2xl font-bold text-gray-900">Order Summary</h2>
                        <div className="mt-6 flow-root">
                            <ul className="-my-4 divide-y divide-gray-200 border-b">
                                {cartItems.map(item => (
                                    <li key={item.id} className="flex items-center py-4 space-x-4">
                                        <img src={item.pizza.imageUrl} alt={item.pizza.name} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 truncate">{item.pizza.name} <span className="text-gray-500">x{item.quantity}</span></p>
                                            <p className="text-sm text-gray-500">{item.size}</p>
                                        </div>
                                        <p className="font-medium text-gray-900">${(item.finalPrice * item.quantity).toFixed(2)}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <dl className="mt-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <dt className="text-sm text-gray-600">Subtotal</dt>
                                <dd className="text-sm font-medium text-gray-900">${subtotal.toFixed(2)}</dd>
                            </div>
                             <div className="flex items-center justify-between">
                                <dt className="text-sm text-gray-600">Taxes</dt>
                                <dd className="text-sm font-medium text-gray-900">${taxes.toFixed(2)}</dd>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                <dt className="text-base font-medium text-gray-900">Total</dt>
                                <dd className="text-base font-medium text-gray-900">${total.toFixed(2)}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* Delivery Form */}
                    <div>
                         <h2 className="text-2xl font-bold text-gray-900">Delivery Details</h2>
                         <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-y-6">
                            <div>
                                <label htmlFor="full-name" className="block text-sm font-medium text-gray-700">Full name</label>
                                <input type="text" id="full-name" name="full-name" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900" />
                            </div>
                             <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                                <input type="email" id="email" name="email" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900" />
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Delivery address</label>
                                <input type="text" id="address" name="address" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-red-500 focus:border-red-500 bg-white text-gray-900" />
                            </div>
                             <div>
                                <button
                                    type="submit"
                                    className="w-full py-3 px-6 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-transform transform hover:scale-105 shadow-lg"
                                >
                                    Place Order
                                </button>
                            </div>
                         </form>
                    </div>
                </div>
            </div>
        </main>
    );
};