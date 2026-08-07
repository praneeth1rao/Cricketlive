import React, { useEffect, useState } from "react";
import { getRecentMatches } from "../services/api";
import "../styles/Home.css";

function Recent() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    const data = await getRecentMatches();
    setMatches(data || []);
  };

  return (
    <div className="page">

      <div className="match-container">

        <h2 className="match-title">
          🏆 Recent Matches
        </h2>

        <div className="match-grid">

          {matches.map((match, index) => {

            const info = match.matchInfo || {};
            const score = match.matchScore || {};

            const team1Score = score.team1Score?.inngs1
              ? `${score.team1Score.inngs1.runs}/${score.team1Score.inngs1.wickets}`
              : "-";

            const team2Score = score.team2Score?.inngs1
              ? `${score.team2Score.inngs1.runs}/${score.team2Score.inngs1.wickets}`
              : "-";

            return (

              <div
                className="match-card"
                key={info.matchId || index}
              >

                <div className="status">
                  {info.state}
                </div>

                <h2>{info.team1?.teamName}</h2>
                <h3>{team1Score}</h3>

                <h3>VS</h3>

                <h2>{info.team2?.teamName}</h2>
                <h3>{team2Score}</h3>

                <p>
                  <strong>Match :</strong>{" "}
                  {info.matchDesc}
                </p>

                <p>
                  <strong>Series :</strong>{" "}
                  {info.seriesName}
                </p>

                <p>
                  <strong>Result :</strong>{" "}
                  {info.status}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </div>
  );
}

export default Recent;