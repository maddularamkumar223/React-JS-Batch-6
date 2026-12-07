import React, { useRef } from "react";
import Login from "./Login";
import Music from "./Music";
import MusicPlayer from "./musicPlayer/MusicPlayer";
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

      {/* <Login /> */}
      {/* <Music /> */}
      <MusicPlayer />
    </div>
  );
};
export default App;
