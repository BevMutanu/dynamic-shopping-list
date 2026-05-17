import { useState } from "react";
import ProductList from "./components/ProductList.jsx";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState([]);

  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Product data
  const products = [
    { id: 1, name: "Milk", category: "Dairy" },
    { id: 2, name: "Cheese", category: "Dairy" },
    { id: 3, name: "Apple", category: "Fruit" },
    { id: 4, name: "Banana", category: "Fruit" },
    { id: 5, name: "Bread", category: "Bakery" },
  ];

  // Add product to cart
  function addToCart(product) {
    setCartItems([...cartItems, product]);
  }

  // Filter products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <h1>🛍 Bev’s Market</h1>

      <DarkModeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Dairy">Dairy</option>
        <option value="Fruit">Fruit</option>
        <option value="Bakery">Bakery</option>
      </select>

      <ProductList
        products={filteredProducts}
        addToCart={addToCart}
      />

      <Cart cartItems={cartItems} />
    </div>
  );
}

export default App;