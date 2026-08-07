import React, { useEffect, useState } from "react";
import { getUpcomingMatches } from "../services/api";
import "../styles/Home.css";

function Upcoming() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    const data = await getUpcomingMatches();
    setMatches(data || []);
  };

  return (
    <div className="page">

      <div className="match-container">

        <h2 className="match-title">
          📅 Upcoming Matches
        </h2>

        <div className="match-grid">

          {matches.map((match, index) => {

            const info = match.matchInfo || {};

            return (

              <div
                className="match-card"
                key={info.matchId || index}
              >

                <div className="status">
                  Upcoming
                </div>

                <h2>{info.team1?.teamName}</h2>

                <h3>VS</h3>

                <h2>{info.team2?.teamName}</h2>

                <p>
                  <strong>Match :</strong>{" "}
                  {info.matchDesc}
                </p>

                <p>
                  <strong>Series :</strong>{" "}
                  {info.seriesName}
                </p>

                <p>
                  <strong>Format :</strong>{" "}
                  {info.matchFormat}
                </p>

                <p>
                  📍 {info.venueInfo?.ground},{" "}
                  {info.venueInfo?.city}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </div>
  );
}

export default Upcoming;