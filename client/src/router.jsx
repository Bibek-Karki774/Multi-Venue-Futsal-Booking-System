import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/public/Home";
import App from "./App";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/public/ForgotPassword";
import CreateAccount from "./pages/auth/CreateAccount";
import Venue from "../src/pages/public/Venue"
import OpenMatches from "../src/pages/public/OpenMatches"
import Slot from "../src/pages/public/Slot"
import Gallery from "./pages/public/Gallery";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";
import Member from "./pages/member/Member";
import Owner from "./pages/owner/Owner";  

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
        element: <Venue/>,
      },
      {
        path: "matches",
        element: <OpenMatches />
      },
      {
        path: "slots",
        element: <Slot/>
      },
      {
        path: "gallery",
        element: <Gallery />,
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Contact />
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
      { path: "member", element: <Member /> },
      { path: "owner", element: <Owner /> },
      
    ],
  },
]);

export default router;
