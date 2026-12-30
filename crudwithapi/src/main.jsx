import { createRoot } from "react-dom/client";
import App from "./App";
import { RouterProvider } from "react-router-dom";
import RouteData from "./routes/RouteData";
import ProductProvider from "./context/ProductProvider";
createRoot(document.getElementById("root")).render(
  <ProductProvider>
    <RouterProvider router={RouteData}>
      <App />
    </RouterProvider>
  </ProductProvider>,
);
