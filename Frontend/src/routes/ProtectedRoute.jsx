import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Auth from "../pages/Auth";
import Header from "../components/Header";
import Home from "../pages/Home";

function App() {
  const { user } = useContext(AuthContext);

  if (!user) return <Auth />; 

  return (
    <div>
      <Header />
      <Home />
    </div>
  );
}

export default App;
