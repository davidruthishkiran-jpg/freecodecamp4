import Button from "./Button";

const buttons = [
  { id: "clear", value: "clear" },
  { id: "divide", value: "/" },
  { id: "multiply", value: "*" },
  { id: "seven", value: "7" },
  { id: "eight", value: "8" },
  { id: "nine", value: "9" },
  { id: "subtract", value: "-" },
  { id: "four", value: "4" },
  { id: "five", value: "5" },
  { id: "six", value: "6" },
  { id: "add", value: "+" },
  { id: "one", value: "1" },
  { id: "two", value: "2" },
  { id: "three", value: "3" },
  { id: "equals", value: "=" },
  { id: "zero", value: "0" },
  { id: "decimal", value: "." }
];

function Keypad({ handleInput }) {
  return (
    <div className="keypad">
      {buttons.map((btn) => (
        <Button
          key={btn.id}
          id={btn.id}
          value={btn.value}
          handleClick={handleInput}
        />
      ))}
    </div>
  );
}

export default Keypad;
