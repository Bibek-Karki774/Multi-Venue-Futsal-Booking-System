import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/public/Home";
import App from "./App";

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
    ],
  },
]);

export default router;
