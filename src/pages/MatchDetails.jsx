
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
 import {
  getMatchScorecard,
  getMatchInfo,
} from "../services/api";
import "../styles/MatchDetails.css";
import ChatBot from "../components/ChatBot";

function MatchDetails() {
  const { id } = useParams();

  const [scorecard, setScorecard] = useState(null);
  const [commentary, setCommentary] = useState(null);
  const [activeTab, setActiveTab] = useState("scorecard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
   const [matchInfo, setMatchInfo] = useState(null);

const score = await getMatchScorecard(id);
const info = await getMatchInfo(id);

setScorecard(score);
setMatchInfo(info);

    
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Match Details...</h2>
      </div>
    );
  }

  return (
    <div className="details-page">

      {/* Header */}

      <div className="match-status-card">

        <h1>
          {commentary?.matchheaders?.team1?.teamname} vs{" "}
          {commentary?.matchheaders?.team2?.teamname}
        </h1>

        <h3>{commentary?.matchheaders?.status}</h3>

        <div className="status-grid">

          <p>
            <strong>State</strong><br />
            {commentary?.matchheaders?.state}
          </p>

          <p>
            <strong>Format</strong><br />
            {commentary?.matchheaders?.matchformat}
          </p>

          <p>
            <strong>Series</strong><br />
            {commentary?.matchheaders?.seriesname}
          </p>

          <p>
            <strong>Match</strong><br />
            {commentary?.matchheaders?.matchdesc}
          </p>

        </div>

      </div>

      {/* Tabs */}

      <div className="tabs">

        <button
          className={activeTab === "scorecard" ? "active" : ""}
          onClick={() => setActiveTab("scorecard")}
        >
          🏏 Scorecard
        </button>

        <button
          className={activeTab === "commentary" ? "active" : ""}
          onClick={() => setActiveTab("commentary")}
        >
          💬 Commentary
        </button>

        <button
          className={activeTab === "info" ? "active" : ""}
          onClick={() => setActiveTab("info")}
        >
          ℹ Match Info
        </button>

      </div>

      {/* SCORECARD */}

     {activeTab === "scorecard" && (

<div>

{scorecard?.scorecard?.map((innings,index)=>(

<div className="innings-card" key={index}>

<h2>

{innings.batteamname || `Innings ${index+1}`}

{" "}

{innings.score}/{innings.wickets}

({innings.overs} Overs)

</h2>

<table className="score-table">

<thead>

<tr>

<th>Batter</th>

<th>R</th>

<th>B</th>

<th>4s</th>

<th>6s</th>

<th>SR</th>

</tr>

</thead>

<tbody>

{innings.batsman?.map((bat)=>(

<tr key={bat.id}>

<td>{bat.name}</td>

<td>{bat.runs}</td>

<td>{bat.balls}</td>

<td>{bat.fours}</td>

<td>{bat.sixes}</td>

<td>{bat.strkrate}</td>

</tr>

))}

</tbody>

</table>

<h3>Bowling</h3>

<table className="score-table">

<thead>

<tr>

<th>Bowler</th>

<th>O</th>

<th>M</th>

<th>R</th>

<th>W</th>

<th>Eco</th>

</tr>

</thead>

<tbody>

{innings.bowler?.map((bowler)=>(

<tr key={bowler.id}>

<td>{bowler.name}</td>

<td>{bowler.overs}</td>

<td>{bowler.maidens}</td>

<td>{bowler.runs}</td>

<td>{bowler.wickets}</td>

<td>{bowler.economy}</td>

</tr>

))}

</tbody>

</table>

</div>

))}

</div>

)}
    

      {/* COMMENTARY */}

      {activeTab === "commentary" && (

<div className="commentary-container">

{commentary?.comwrapper?.map((item,index)=>{

const comm=item.commentary;

if(!comm) return null;

return(

<div className="commentary-card" key={index}>

<div className="commentary-header">

<span className="over">

{comm.overnum || "-"}

</span>

<span className="event">

{comm.eventtype || "Ball"}

</span>

</div>

<p className="commentary-text">

{comm.commtxt}

</p>

</div>

);

})}

</div>

)}
      

      {/* MATCH INFO */}

      {activeTab === "info" && (

        <>

        {/* Match Statistics */}

<div className="stats-card">

  <h2>📊 Match Statistics</h2>

  <div className="info-grid">

    <div className="info-box">
      <h4>Current Run Rate</h4>
      <p>{commentary?.miniscore?.crr || "-"}</p>
    </div>

    <div className="info-box">
      <h4>Partnership</h4>
      <p>{commentary?.miniscore?.partnership || "-"}</p>
    </div>

    <div className="info-box">
      <h4>Last Wicket</h4>
      <p>{commentary?.miniscore?.lastwkt || "-"}</p>
    </div>

    <div className="info-box">
      <h4>Current Over</h4>
      <p>{commentary?.miniscore?.curovsstats || "-"}</p>
    </div>

  </div>

</div>


{/* Toss Information */}

<div className="stats-card">

  <h2>🪙 Toss Information</h2>

  <p>

    <strong>Toss Winner :</strong>{" "}

    {commentary?.matchheaders?.tossresults?.tosswinnername || "-"}

  </p>

  <p>

    <strong>Decision :</strong>{" "}

    {commentary?.matchheaders?.tossresults?.decision || "-"}

  </p>

</div>


/* Player of the Match */

<div className="stats-card">

  <h2>🏆 Player of the Match</h2>

  {commentary?.matchheaders?.momplayers?.player?.length > 0 ? (

    commentary.matchheaders.momplayers.player.map((player) => (

      <div className="player-card" key={player.id}>

        <h3>{player.name}</h3>

        {player.battingsummary && (

          <p>

            <strong>Batting :</strong> {player.battingsummary}

          </p>

        )}

        {player.bowlingsummary && (

          <p>

            <strong>Bowling :</strong> {player.bowlingsummary}

          </p>

        )}

      </div>

    ))

  ) : (

    <p>No Player of the Match available.</p>

  )}

</div>


{/* Match Summary */}

<div className="stats-card">

  <h2>📋 Match Summary</h2>

  <p>

    <strong>State :</strong>{" "}

    {commentary?.matchheaders?.state}

  </p>

  <p>

    <strong>Status :</strong>{" "}

    {commentary?.matchheaders?.status}

  </p>

  <p>

    <strong>Series :</strong>{" "}

    {commentary?.matchheaders?.seriesname}

  </p>

  <p>

    <strong>Format :</strong>{" "}

    {commentary?.matchheaders?.matchformat}

  </p>

<ChatBot
  scorecard={scorecard}
  matchInfo={matchInfo}
/>
</div>

        </>

      )}

    </div>

  );

}
export default MatchDetails;