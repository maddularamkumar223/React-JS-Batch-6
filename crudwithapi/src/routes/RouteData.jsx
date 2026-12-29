import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Homepage from "../pages/Homepage";
import AddProducts from "../pages/AddProducts";
import SingleProduct from "../pages/SingleProduct";

let RouteData = createBrowserRouter([
  {
    element: <App />,
    path: "/",
    children: [
      {
        element: <Homepage />,
        index: true,
      },
      {
        element: <AddProducts />,
        path: "/addProducts",
      },
      {
        element: <SingleProduct />,
        path: "/singleProduct",
      },
    ],
  },
]);
export default RouteData;
