import React, { useState } from "react";

export default function Calculator() {

  
  const [input, setInput] = useState("");
  
  const [result, setResult] = useState("");

  const handleClick = (value) => {

    if (value === "C") {
      setInput("");

      setResult("");
    } else if (value === "=") {
      try {
      
        const res = eval(input);
        setResult(res);
      } catch {

        setResult("Error");
      }
    } else if (value === "DEL") {

      setInput(input.slice(0, -1));

    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", "%"
  ];

  return (
    <div className="calc-container">
      <div className="calc-card">
        <div className="display">

          <div className="input">{input || "0"}</div>

          <div className="result">{result}</div>
        </div>
        <div className="buttons">

          {buttons.map((btn, i) => (

            <button
              key={i}
              className={`btn ${btn === "=" ? "equals" : ""}`}

              onClick={() => handleClick(btn)}
            >

              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
