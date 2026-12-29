import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Products from "../pages/products/Products";
import Men from "../pages/products/Men";
import Women from "../pages/products/Women";
import Kids from "../pages/products/Kids";
import SingleProduct from "../components/SingleProduct";

let RouterData = createBrowserRouter([
  {
    element: <App />,
    path: "/",
    children: [
      {
        element: <HomePage />,
        path: "/home",
      },
      {
        element: <About />,
        path: "/about",
      },
      {
        element: <Contact />,
        path: "/contact",
      },
      {
        element: <Products />,
        path: "/products",
        children: [
          {
            index: true,
            element: <Men />,
          },
          {
            element: <Women />,
            path: "/products/women",
          },
          {
            element: <Kids />,
            path: "/products/kids",
          },
        ],
      },
      {
        element:<SingleProduct/>,
        path:"/singleProduct/:id"
      }
    ],
  },
]);

export default RouterData;
