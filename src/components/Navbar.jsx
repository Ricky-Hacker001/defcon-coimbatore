import React, { useEffect, useState } from "react";

const Navbar = ({ page, navigate }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const NAV = [
    { label: "HOME", page: "home" },
    { label: "TEAM", page: "team" }
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(5,5,5,0.97)" : "transparent",
        borderBottom: `1px solid ${
          scrolled ? "rgba(74,222,128,0.12)" : "transparent"
        }`,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.4s ease"
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "52px"
        }}
      >
        <div
          onClick={() => navigate("home")}
          style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
        >
          <span style={{ color: "#4ade80", fontSize: "18px" }}>⊕</span>

          <div>
            <div style={{ color: "#fff", fontSize: "13px", fontWeight: 700 }}>
              DCG91422
            </div>
            <div
              style={{
                color: "rgba(74,222,128,0.45)",
                fontSize: "8px",
                letterSpacing: "0.35em"
              }}
            >
              DEF CON COIMBATORE
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "28px" }}>
          {NAV.map((item) => (
            <span
              key={item.label}
              onClick={() => navigate(item.page)}
              style={{
                color: page === item.page ? "#4ade80" : "rgba(255,255,255,0.35)",
                fontSize: "10px",
                letterSpacing: "0.3em",
                cursor: "pointer"
              }}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;