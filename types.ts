export interface Pizza {
  name: string;
  description: string;
  price: number; // Base price for a medium size
  imageUrl: string;
  ingredients: string[];
}

export type PizzaSize = 'Medium' | 'Large' | 'Extra Large';

export interface Topping {
  name: string;
  price: number;
}

export interface CartItem {
  id: string; // Unique ID for this specific configuration (e.g., pizzaName-size-sortedToppings)
  pizza: Pizza;
  size: PizzaSize;
  toppings: string[];
  finalPrice: number;
  quantity: number;
}