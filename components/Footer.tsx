import React from 'react';
import { PizzaIcon } from './icons/PizzaIcon';

export const Footer: React.FC = () => {
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center gap-2 mb-6">
          <PizzaIcon className="h-8 w-8 text-red-500" />
          <span className="text-xl font-bold">Forno d'Oro Pizzeria</span>
        </div>
        <nav className="flex flex-wrap justify-center -mx-5 -my-2 mb-6">
          <div className="px-5 py-2">
            <a href="#menu" onClick={(e) => handleNavClick(e, 'menu')} className="text-base text-gray-400 hover:text-white">Menu</a>
          </div>
           <div className="px-5 py-2">
            <a href="#gallery" onClick={(e) => handleNavClick(e, 'gallery')} className="text-base text-gray-400 hover:text-white">Gallery</a>
          </div>
          <div className="px-5 py-2">
            <a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')} className="text-base text-gray-400 hover:text-white">Reviews</a>
          </div>
          <div className="px-5 py-2">
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="text-base text-gray-400 hover:text-white">About</a>
          </div>
          <div className="px-5 py-2">
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="text-base text-gray-400 hover:text-white">Contact</a>
          </div>
        </nav>
        <p className="text-center text-base text-gray-500">
          &copy; {new Date().getFullYear()} Forno d'Oro Pizzeria. All rights reserved.
        </p>
      </div>
    </footer>
  );
};