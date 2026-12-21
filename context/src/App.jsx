import { useContext } from "react";
import Parent1 from "./parent1/Parent1";
import Parent2 from "./parent2/Parent2";
import { themeContext } from "./context/ThemeProvider";

const App = () => {
  let { theme, handleTheme, dark, light } = useContext(themeContext);
  return (
    <div style={theme ? dark : light}>
      <buttond  onClick={handleTheme}>{theme ? "Light" : "Dark"}</button>
      <Parent1 />
      <Parent2 />
    </div>
  );
};

export default App;
