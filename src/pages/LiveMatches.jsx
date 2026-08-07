import React, { useEffect, useState } from "react";
import { getLiveMatches } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function LiveMatches() {
  const [matches, setMatches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    const data = await getLiveMatches();
    setMatches(data || []);
  };

  return (
    <div className="page">
      <div className="match-container">

        <h2 className="match-title">🏏 Live Matches</h2>

        <div className="match-grid">

          {matches.map((match, index) => {

            const info = match.matchInfo || {};
            const score = match.matchScore || {};

            const team1 = info.team1?.teamName || "Team 1";
            const team2 = info.team2?.teamName || "Team 2";

            const team1Score = score.team1Score?.inngs1
              ? `${score.team1Score.inngs1.runs}/${score.team1Score.inngs1.wickets} (${score.team1Score.inngs1.overs})`
              : "Yet to Bat";

            const team2Score = score.team2Score?.inngs1
              ? `${score.team2Score.inngs1.runs}/${score.team2Score.inngs1.wickets} (${score.team2Score.inngs1.overs})`
              : "Yet to Bat";

            return (
              <div className="match-card" key={info.matchId || index}>

                <div className="status">{info.status}</div>

                <h2>{team1}</h2>
                <h3>{team1Score}</h3>

                <h3>VS</h3>

                <h2>{team2}</h2>
                <h3>{team2Score}</h3>

                <p><strong>Match :</strong> {info.matchDesc}</p>
                <p><strong>Series :</strong> {info.seriesName}</p>
                <p><strong>Format :</strong> {info.matchFormat}</p>

                <button
                  className="score-btn"
                  onClick={() => navigate(`/match/${info.matchId}`)}
                >
                  View Details
                </button>

              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
}

export default LiveMatches;