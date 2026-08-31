import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = () => {
    const value = Number(number);

    if (number.trim() === "" || Number.isNaN(value)) {
      setResult("Not a valid number!");
      return;
    }

    if (value % 2 === 0) {
      setResult(`The number ${number} is even!`);
    } else {
      setResult(`Oops, ${number} is odd!`);
    }
  };

  return (
    <div className="app">
      <div className="checker-card">
        <h1>Even or Odd Checker</h1>

        <input
          type="text"
          name="number"
          placeholder="Enter a number"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
        />

        <button onClick={handleCheck}>Check</button>

        {result && <p className="result">{result}</p>}
      </div>
    </div>
  );
}

export default App;
