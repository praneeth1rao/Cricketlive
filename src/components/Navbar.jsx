import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>🏏 CricLive AI</h2>

      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "25px",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/live" style={linkStyle}>
            Live
          </Link>
        </li>

        <li>
          <Link to="/upcoming" style={linkStyle}>
            Upcoming
          </Link>
        </li>

        <li>
          <Link to="/recent" style={linkStyle}>
            Recent
          </Link>
        </li>

        <li>
          <Link to="/news" style={linkStyle}>
            News
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

export default Navbar;