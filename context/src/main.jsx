import { createRoot } from "react-dom/client";
import App from "./App";
import MessageProvider from "./context/MessageProvider";
import ThemeProvider from "./context/ThemeProvider";

// ! Context: It is a react feature we can send the data from one component to another content.
// ! Context is used to avoid the prop drilling
createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <MessageProvider>
      <App />
    </MessageProvider>
  </ThemeProvider>,
);
