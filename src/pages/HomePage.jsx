import React from "react";

const HomePage = ({ navigate }) => {
  return (
    <section
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        background: "#050505",
        color: "#e5e5e5"
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "80px 40px"
        }}
      >
        <p
          style={{
            color: "rgba(74,222,128,0.4)",
            fontSize: "10px",
            letterSpacing: "0.4em"
          }}
        >
          STATUS: ACTIVE
        </p>

        <h1
          style={{
            fontSize: "90px",
            fontWeight: 700,
            color: "#4ade80",
            marginTop: "10px"
          }}
        >
          DCG91422
        </h1>

        <p
          style={{
            marginTop: "20px",
            maxWidth: "500px",
            color: "rgba(255,255,255,0.5)"
          }}
        >
          A multidisciplinary unit of security researchers, red teamers,
          exploit developers and hackers building offensive security
          capabilities in Coimbatore.
        </p>

        <button
          onClick={() => navigate("team")}
          style={{
            marginTop: "40px",
            background: "#4ade80",
            color: "#000",
            padding: "14px 28px",
            border: "none",
            cursor: "pointer",
            fontSize: "10px",
            letterSpacing: "0.3em"
          }}
        >
          MEET THE TEAM →
        </button>
      </div>
    </section>
  );
};

export default HomePage;