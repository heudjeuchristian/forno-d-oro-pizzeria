import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img 
            src="https://ohmyfacts.com/wp-content/uploads/2024/05/20-must-know-nutrition-facts-about-pizza-hut-meals-1714637563.jpg" 
            alt="Chef making pizza" 
            className="rounded-lg shadow-2xl w-full"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-4xl font-extrabold text-gray-900">About Forno d'Oro Pizzeria</h2>
          <p className="mt-4 text-lg text-gray-600">
            Founded in 2024, Forno d'Oro Pizzeria was born from a passion for authentic Italian cooking and a dream to share it with our community. Our journey began with old family recipes passed down through generations, adapted with a modern twist.
          </p>
          <p className="mt-4 text-lg text-gray-600">
            We believe in quality, from sourcing the freshest local ingredients to hand-crafting each pizza with love and care. Our dough is made fresh daily, and our sauce is a secret family recipe. Come taste the tradition!
          </p>
        </div>
      </div>
    </section>
  );
};