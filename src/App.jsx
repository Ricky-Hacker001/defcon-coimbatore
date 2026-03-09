import React, { useState } from "react";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TeamPage from "./pages/TeamPage";

const App = () => {
  const [page, setPage] = useState("home");

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ background: "#050505", minHeight: "100vh" }}>
      <Navbar page={page} navigate={navigate} />

      {page === "home" ? (
        <HomePage navigate={navigate} />
      ) : (
        <TeamPage />
      )}
    </div>
  );
};

export default App;