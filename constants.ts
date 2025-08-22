import type { Pizza, Topping } from './types';

export const MENU_PIZZAS: Pizza[] = [
  {
    name: 'Classic Margherita',
    description: 'A timeless classic with rich tomato sauce, fresh mozzarella, and aromatic basil.',
    price: 12.99,
    imageUrl: 'https://cookingitalians.com/wp-content/uploads/2024/11/Margherita-Pizza.jpg',
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Basil'],
  },
  {
    name: 'Pepperoni Feast',
    description: 'Loaded with spicy pepperoni and gooey melted mozzarella cheese.',
    price: 14.99,
    imageUrl: 'https://pbs.twimg.com/media/Dwbyg66WsAU8Foy.jpg',
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Pepperoni'],
  },
  {
    name: 'Veggie Supreme',
    description: 'A garden on a pizza! Bell peppers, onions, olives, and mushrooms.',
    price: 13.99,
    imageUrl: 'https://www.thursdaynightpizza.com/wp-content/uploads/2022/06/veggie-pizza-side-view-out-of-oven-720x480.png',
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Bell Peppers', 'Onions', 'Olives', 'Mushrooms'],
  },
  {
    name: 'BBQ Chicken',
    description: 'Tangy BBQ sauce, grilled chicken, red onions, and fresh cilantro.',
    price: 15.99,
    imageUrl: 'https://i.pinimg.com/736x/3a/fb/ba/3afbba62b8d3bf4658fcd3c472de12bd.jpg',
    ingredients: ['BBQ Sauce', 'Mozzarella', 'Chicken', 'Red Onions', 'Cilantro'],
  },
  {
    name: 'Hawaiian Paradise',
    description: 'A sweet and savory delight with juicy pineapple and savory ham.',
    price: 14.99,
    imageUrl: 'https://www.dominos.com.sg/ManagedAssets/SG/product/PXVH/SG_PXVH_en_hero_12860.jpg?v-1810547859',
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Ham', 'Pineapple'],
  },
    {
    name: 'Meat Lover\'s',
    description: 'For the carnivores: pepperoni, sausage, bacon, and ham.',
    price: 16.99,
    imageUrl: 'https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/ezkaypof/8fa2a463-af9d-4054-a56e-c91351a0cbd8.jpg',
    ingredients: ['Tomato Sauce', 'Mozzarella', 'Pepperoni', 'Sausage', 'Bacon', 'Ham'],
  },
];

export const EXTRA_TOPPINGS: Topping[] = [
    { name: 'Extra Cheese', price: 1.50 },
    { name: 'Pepperoni', price: 1.50 },
    { name: 'Sausage', price: 1.50 },
    { name: 'Bacon', price: 1.50 },
    { name: 'Mushrooms', price: 0.75 },
    { name: 'Onions', price: 0.75 },
    { name: 'Bell Peppers', price: 0.75 },
    { name: 'Olives', price: 0.75 },
    { name: 'Jalapeños', price: 1.00 },
    { name: 'Pineapple', price: 1.00 },
    { name: 'Chicken', price: 2.00 },
];

export const SIZE_MULTIPLIERS: Record<string, number> = {
    'Medium': 1,
    'Large': 1.25,
    'Extra Large': 1.5,
};

export const GALLERY_IMAGES: { src: string; alt: string; }[] = [
  { src: 'https://images.unsplash.com/photo-1751026044592-1c395868257a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8', alt: 'A delicious pizza on a wooden board' },
  { src: 'https://media.istockphoto.com/id/938742222/photo/cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=D1z4xPCs-qQIZyUqRcHrnsJSJy_YbUD9udOrXpilNpI=', alt: 'Close-up of a cheese pull from a pizza slice' },
  { src: 'https://img.freepik.com/premium-photo/view-friends-sharing-pizza-pub_637285-8081.jpg', alt: 'Friends sharing a pizza at a table' },
  { src: 'https://media.istockphoto.com/id/1532973523/photo/chef-preparing-pizza-in-kitchen-next-to-oven.jpg?s=612x612&w=0&k=20&c=aby9AK8Rtc5B9tc2t9oMBFlbUrkiSVJivTDYGUFdvrw=', alt: 'Our chef tossing pizza dough in the air' },
];

export const TESTIMONIALS: { name: string; quote: string; avatar: string; }[] = [
    {
        name: 'Sarah J.',
        quote: "Absolutely the best pizza in town! The crust is perfect, and the ingredients are so fresh. The Classic Margherita is a must-try!",
        avatar: 'https://cdn.psychologytoday.com/sites/default/files/styles/article-inline-half-caption/public/field_blog_entry_images/2018-09/shutterstock_648907024.jpg?itok=0hb44OrI',
    },
    {
        name: 'Mike R.',
        quote: "I'm a huge fan of the Meat Lover's pizza. It's packed with flavor and quality toppings. Fast delivery and friendly service too!",
        avatar: 'https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg',
    },
    {
        name: 'Emily Chen',
        quote: "Forno d'Oro Pizzeria is our go-to for family pizza night. The Veggie Supreme is my favorite. Consistent quality and great taste every time.",
        avatar: 'https://res.cloudinary.com/dk0z4ums3/image/upload/v1613385371/attached_image/ini-tanda-dan-cara-untuk-berhenti-menjadi-people-pleaser.jpg',
    },
];