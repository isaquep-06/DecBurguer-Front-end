import { createBrowserRouter } from "react-router-dom";

// Pages
import Login from "../containers/login/login";
import Register from "../containers/login/Register";
import Home from "../containers/Home/Home";
import { Menu } from "../containers/Menu/menu";
import Cart from "../containers/Cart/Cart";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/registro',
    element: <Register />
  },
  {
    path: '/menu',
    element: <Menu />
  },
  {
    path: '/carrinho',
    element: <Cart />
  }
])