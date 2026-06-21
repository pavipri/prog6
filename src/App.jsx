import React, { createContext, useContext, useState } from "react";

// Create Context
const CartContext = createContext();

// Products Component
function Products() {
  const { cartItems, setCartItems } = useContext(CartContext);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div>
      <h2>Products Page</h2>

      <button onClick={() => addToCart("Laptop")}>
        Add Laptop
      </button>

      <button onClick={() => addToCart("Mobile")}>
        Add Mobile
      </button>

      <button onClick={() => addToCart("Headphones")}>
        Add Headphones
      </button>
    </div>
  );
}

// Cart Component
function Cart() {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <h2>Cart Page</h2>

      {cartItems.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Main App
export default function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems }}>
      <div style={{ padding: "20px" }}>
        <h1>Cart Management using Context API</h1>

        <Products />
        <hr />
        <Cart />
      </div>
    </CartContext.Provider>
  );
}