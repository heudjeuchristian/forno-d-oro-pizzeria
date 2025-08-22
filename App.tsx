import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuItem } from './components/MenuItem';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderTracking } from './components/OrderConfirmation';
import { PizzaCustomizationModal } from './components/PizzaCustomizationModal';
import { CartProvider } from './contexts/CartContext';
import { MENU_PIZZAS } from './constants';
import type { Pizza, CartItem } from './types';

type View = 'home' | 'checkout' | 'tracking';

const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [view, setView] = useState<View>('home');
  const [orderId, setOrderId] = useState<string | null>(null);
  const [confirmedOrderItems, setConfirmedOrderItems] = useState<CartItem[]>([]);

  const handlePlaceOrder = (items: CartItem[]) => {
    const newOrderId = Math.random().toString(36).substr(2, 9).toUpperCase();
    setOrderId(newOrderId);
    setConfirmedOrderItems(items);
    setView('tracking');
  };

  const handleStartNewOrder = () => {
    setOrderId(null);
    setConfirmedOrderItems([]);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const renderView = () => {
    switch(view) {
      case 'checkout':
        return <Checkout onPlaceOrder={handlePlaceOrder} onBackToHome={() => setView('home')} />;
      case 'tracking':
        return <OrderTracking orderId={orderId!} items={confirmedOrderItems} onNewOrder={handleStartNewOrder} />;
      case 'home':
      default:
        return (
          <>
            <main>
              <Hero />
              
              <section id="menu" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
                <div className="max-w-7xl mx-auto">
                  <h2 className="text-4xl font-extrabold text-center text-gray-900">Our Classic Menu</h2>
                  <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-gray-500">
                    Hand-crafted pizzas made with the freshest ingredients.
                  </p>
                  <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {MENU_PIZZAS.map((pizza: Pizza) => (
                      <MenuItem key={pizza.name} pizza={pizza} onCustomize={setSelectedPizza} />
                    ))}
                  </div>
                </div>
              </section>
              
              <Gallery />
              <Testimonials />
              <About />
              <Contact />

            </main>
            <Footer />
          </>
        )
    }
  }

  return (
    <CartProvider>
      <div className="bg-gray-50 min-h-screen text-gray-800">
        <Header onCartClick={() => setIsCartOpen(true)} onLogoClick={() => setView('home')} />
        
        {view !== 'checkout' && view !== 'tracking' && (
          <Cart 
            isOpen={isCartOpen} 
            onClose={() => setIsCartOpen(false)} 
            onCheckout={() => {
              setIsCartOpen(false);
              setView('checkout');
            }} 
          />
        )}
        
        {selectedPizza && (
          <PizzaCustomizationModal 
            pizza={selectedPizza} 
            onClose={() => setSelectedPizza(null)}
            onAddToCart={() => {
              setSelectedPizza(null);
              setIsCartOpen(true);
            }}
          />
        )}
        
        {renderView()}

      </div>
    </CartProvider>
  );
};

export default App;