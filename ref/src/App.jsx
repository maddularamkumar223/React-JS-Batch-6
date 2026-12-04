import React, { useRef } from "react";
import Login from "./Login";
const App = () => {
  let inputRef = useRef();
  let handleRef = (e) => {
    console.log(e);
    console.log(inputRef.current.value);
  };
  return (
    <div>
      {/* <label htmlFor="">Username</label>
      <input type="text" ref={inputRef} />
      <button onClick={handleRef}>Submit</button> */}

      <Login />
    </div>
  );
};
export default App;
