import React from 'react';

export const Hero: React.FC = () => {
    const handleScrollToMenu = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

  return (
    <section className="relative bg-white">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://picsum.photos/seed/pizzabg/1920/1080"
          alt="Pizza background"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Authentic Italian Pizza, <span className="text-red-500">Delivered.</span>
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-gray-200">
          Experience the taste of tradition. Explore our hand-crafted pizzas made with the freshest ingredients.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <a
            href="#menu"
            onClick={handleScrollToMenu}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-red-600 hover:bg-red-700 transition-transform transform hover:scale-105 shadow-lg"
          >
            View Our Menu
          </a>
        </div>
      </div>
    </section>
  );
};