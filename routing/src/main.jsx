import { createRoot } from "react-dom/client";
import App from "./App";
import { RouterProvider } from "react-router-dom";
import RouterData from "./routes/RouterData";

createRoot(document.getElementById("root")).render(
  <RouterProvider router={RouterData}>
    <App />
  </RouterProvider>,
);
