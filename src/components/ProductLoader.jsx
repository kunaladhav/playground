const products = [
  { id: 1, name: "iPhone 16", price: 799, category: "Electronics" },
  { id: 2, name: "Samsung Galaxy S25", price: 899, category: "Electronics" },
  { id: 3, name: "Google Pixel 9", price: 699, category: "Electronics" },
  { id: 4, name: "MacBook Air", price: 1099, category: "Electronics" },
  { id: 5, name: "Wireless Mouse", price: 29, category: "Accessories" },
  { id: 6, name: "Mechanical Keyboard", price: 89, category: "Accessories" },
];

const ProductLoader = () => {
  return products;
};

export { ProductLoader };
