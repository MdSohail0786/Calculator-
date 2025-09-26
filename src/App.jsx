import React, { useState } from "react";
import "./App.css";

const appTitle = import.meta.env.VITE_APP_TITLE || "Calculator";

function App() {
  const [input, setInput] = useState("");

  const addToInput = (value) => {
    // Prevent multiple operators in a row
    const operators = ["+", "-", "*", "/"];
    const lastChar = input.slice(-1);
    if (
      operators.includes(value) &&
      (input === "" || operators.includes(lastChar))
    ) {
      return;
    }
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculateResult = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(input);
      setInput(String(result));
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <h1>{appTitle}</h1>
      <div className="display" data-testid="display">
        {input || "0"}
      </div>
      <div className="buttons">
        <button className="btn btn-clear" onClick={clearInput}>
          C
        </button>
        <button className="btn" onClick={() => addToInput("/")}>
          &divide;
        </button>
        <button className="btn" onClick={() => addToInput("*")}>
          &times;
        </button>
        <button className="btn" onClick={() => addToInput("-")}>
          &minus;
        </button>

        <button className="btn" onClick={() => addToInput("7")}>
          7
        </button>
        <button className="btn" onClick={() => addToInput("8")}>
          8
        </button>
        <button className="btn" onClick={() => addToInput("9")}>
          9
        </button>
        <button className="btn btn-add" onClick={() => addToInput("+")}>
          +
        </button>

        <button className="btn" onClick={() => addToInput("4")}>
          4
        </button>
        <button className="btn" onClick={() => addToInput("5")}>
          5
        </button>
        <button className="btn" onClick={() => addToInput("6")}>
          6
        </button>
        <button className="btn btn-equal" onClick={calculateResult}>
          =
        </button>

        <button className="btn" onClick={() => addToInput("1")}>
          1
        </button>
        <button className="btn" onClick={() => addToInput("2")}>
          2
        </button>
        <button className="btn" onClick={() => addToInput("3")}>
          3
        </button>

        <button className="btn btn-zero" onClick={() => addToInput("0")}>
          0
        </button>
        <button className="btn" onClick={() => addToInput(".")}>
          .
        </button>
      </div>
    </div>
  );
}

export default App;
