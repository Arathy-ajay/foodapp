import React, { useState } from "react";

import "./App.css";

function App() {
  const favoriteFoods = ["Pizza", "Ice Cream", "Sushi", "Pasta", "Burgers"];
  const [message, setMessage] = useState("Select a food that you love!");

  // Function to handle button click
  const showLoveMessage = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">🍽️ My Favorite Foods</h1>

      <ul className="list-group mx-auto" style={{ width: "300px" }}>
        {favoriteFoods.map((food, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {food}
            <button
              className="btn btn-sm btn-primary"
              onClick={() => showLoveMessage(food)}
            >
              Show Love
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-4 fs-5 fw-semibold text-success">{message}</p>
    </div>
  );
}

export default App;
