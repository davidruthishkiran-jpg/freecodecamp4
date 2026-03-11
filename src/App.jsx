import React, { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { evaluateExpression } from "./logic";

function App() {
  const [input, setInput] = useState("0");
  const [evaluated, setEvaluated] = useState(false);

  const handleInput = (value) => {
    if (value === "clear") {
      setInput("0");
      setEvaluated(false);
      return;
    }
    if (value === ".") {
  const parts = input.split(/[\+\-\*\/]/); // split by operators
  const currentNumber = parts[parts.length - 1];
  if (currentNumber.includes(".")) return; // block second decimal
}

    if (value === "=") {
      try {
        const result = evaluateExpression(input);
        setInput(result.toString());
        setEvaluated(true);
      } catch {
        setInput("Error");
      }
      return;
    }
    if (evaluated && /[0-9.]/.test(value)) {
      setInput(value);
      setEvaluated(false);
      return;
    }
    if (input === "0" && /[0-9]/.test(value)) {
      setInput(value);
    } else {
      setInput((prev) => prev + value);
    }
    setEvaluated(false);
  };

  return (
    <div id="calculator">
      <Display value={input} />
      <Keypad handleInput={handleInput} />
    </div>
  );
}

export default App;
