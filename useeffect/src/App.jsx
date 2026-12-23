import React, { useState } from "react";
import UseEffectHook from "./UseEffectHook";

const App = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <h1>App count :{count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <hr />
      {count < 5 && <UseEffectHook />}
    </div>
  );
};

export default App;
