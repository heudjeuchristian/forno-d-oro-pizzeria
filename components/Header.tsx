import React, { useContext, useState } from 'react';
import { PizzaIcon } from './icons/PizzaIcon';
import { CartIcon } from './icons/CartIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XIcon } from './icons/XIcon';
import { CartContext } from '../contexts/CartContext';

interface HeaderProps {
    onCartClick: () => void;
    onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, onLogoClick }) => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    onLogoClick(); // Ensure we are on the home page to see the sections
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 0);
  };

  const navLinks = (
    <>
      <a 
        href="#menu" 
        onClick={(e) => handleNavClick(e, 'menu')}
        className="text-gray-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Menu
      </a>
        <a 
        href="#gallery" 
        onClick={(e) => handleNavClick(e, 'gallery')}
        className="text-gray-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Gallery
      </a>
        <a 
        href="#testimonials" 
        onClick={(e) => handleNavClick(e, 'testimonials')}
        className="text-gray-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Reviews
      </a>
      <a 
        href="#about" 
        onClick={(e) => handleNavClick(e, 'about')}
        className="text-gray-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        About
      </a>
      <a 
        href="#contact" 
        onClick={(e) => handleNavClick(e, 'contact')}
        className="text-gray-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
      >
        Contact
      </a>
    </>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0 flex items-center gap-2" onClick={(e) => {
              e.preventDefault();
              onLogoClick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}>
              <PizzaIcon className="h-10 w-10 text-red-600" />
              <span className="text-2xl font-bold text-gray-900">Forno d'Oro Pizzeria</span>
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks}
            </div>
          </div>
           <div className="flex items-center">
              <button
                onClick={onCartClick}
                className="relative p-2 rounded-full text-gray-600 hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                aria-label="Open shopping cart"
              >
                <CartIcon className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                    {totalItems}
                  </span>
                )}
              </button>
              {/* Mobile menu button */}
              <div className="ml-2 md:hidden">
                  <button
                      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                      type="button"
                      className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-600 focus:ring-white"
                      aria-controls="mobile-menu"
                      aria-expanded="false"
                  >
                      <span className="sr-only">Open main menu</span>
                      {isMobileMenuOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
                  </button>
              </div>
            </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
                {navLinks}
            </div>
        </div>
      )}
    </header>
  );
};