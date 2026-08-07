import React from "react";

function Hero() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        textAlign: "center",
        padding: "80px 20px",
      }}
    >
      <h1 style={{ fontSize: "45px", marginBottom: "20px" }}>
        🏏 Welcome to CricLive AI
      </h1>

      <p style={{ fontSize: "20px", color: "#cbd5e1" }}>
        Live Cricket Scores • Match Schedule • Scorecards • Cricket News
      </p>

      <button
        style={{
          marginTop: "30px",
          padding: "15px 30px",
          border: "none",
          borderRadius: "10px",
          background: "#22c55e",
          color: "white",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        View Live Matches
      </button>
    </div>
  );
}

export default Hero;