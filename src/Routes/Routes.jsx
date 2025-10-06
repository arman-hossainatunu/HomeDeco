import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Wishlist from "../Pages/Wishlist";
import Products from "../Pages/Products";
import Error from "../Pages/Error";
import ProductDetails from "../Pages/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <Error></Error>,
    hydrateFallbackElement: <p className="text-center">loading.....</p>,
    children: [
      {
        index: true,
        loader: () => fetch("../furnitureData.json"),
        Component: Home,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "products",
        Component: Products,
       
      },
      {
        path: "product/:id",
        Component: ProductDetails,
       
      },
      {
        path: "wishlist",
        Component: Wishlist,
      },
    ],
  },
]);

export default router;
