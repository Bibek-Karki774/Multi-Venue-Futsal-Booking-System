import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/public/Home";
import App from "./App";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/public/ForgotPassword";
import CreateAccount from "./pages/auth/CreateAccount";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "venues",
        element: <h1>Venues</h1>,
      },
      {
        path: "matches",
        element: <h1>Open Matches</h1>,
      },
      {
        path: "slots",
        element: <h1>Slots</h1>,
      },
      {
        path: "gallery",
        element: <h1>Gallery</h1>,
      },
      {
        path: "about",
        element: <h1>About</h1>,
      },
      {
        path: "contact",
        element: <h1>Contact</h1>,
      },
      {
        path: "login",
        element: <Login />,
      },
      { 
        path: "forgot-password", element: <ForgotPassword /> 
      },
      {
        path: "register",
        element: <CreateAccount />,
      },
    ],
  },
]);

export default router;
