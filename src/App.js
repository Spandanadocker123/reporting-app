
import {
  createBrowserRouter,
  RouterProvider,
  } from "react-router-dom";

import Home from "./Pages/Home/Home"
import Products from "./Pages/Products/Products"
import Customers from "./Pages/Customers/Customers"
import Login from "./Pages/Login/Login"
import Register from "./Pages/Register/Register"

const router = createBrowserRouter([
  {
    path: "/",
    element:<Home/>,
  },
  {
    path: "/customers/",
    element:<Customers/>,
  },
  {
    path: "/products/",
    element:<Products/>,
  },
    {
    path: "/login/",
    element:<Login/>,
  },
  {
    path: "/register/",
    element:<Register/>,
  },
  
]);

function App() {
  return (
    <div className="App">
     <RouterProvider router={router} />
    </div>
  );
}

export default App;
