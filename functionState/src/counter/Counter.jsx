import { useState } from "react";
const Counter = () => {
  let [count, setCount] = useState(0);

  let inc = () => {
    setCount(count + 1);
  };
  let dec = () => {
    setCount(count - 1);
  };
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={inc}>INC</button>
      <button onClick={dec}>DEC</button>
    </div>
  );
};

export default Counter;
