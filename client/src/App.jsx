import { Outlet } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { useEffect } from "react";
import { useAuth } from "./store/auth";
import { getMe } from "./api/auth";

function App() {
  const login = useAuth((state) => state.login);

  useEffect(() => {
    getMe()
      .then((res) => login(res.data.user))
      .catch(() => {});
  }, []);

  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}

export default App;
