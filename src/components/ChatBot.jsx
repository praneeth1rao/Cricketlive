import React, { useState } from "react";
import "../styles/ChatBot.css";

function ChatBot({ scorecard, commentary }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I'm CricLive AI.\nAsk me about this match.",
    },
  ]);

  const [input, setInput] = useState("");

  const getAnswer = (question) => {
    const q = question.toLowerCase().trim();

    // Winner
    if (q.includes("who won") || q.includes("winner")) {
      return commentary?.matchheaders?.status || "Winner information is unavailable.";
    }

    // Toss
    if (q.includes("toss")) {
      const toss = commentary?.matchheaders?.tossresults;

      if (!toss) return "Toss information is unavailable.";

      return `${toss.tosswinnername} won the toss and chose ${toss.decision}.`;
    }

    // Player of the Match
    if (
      q.includes("player of the match") ||
      q.includes("man of the match") ||
      q.includes("mom")
    ) {
      const player = commentary?.matchheaders?.momplayers?.player?.[0];

      if (!player)
        return "Player of the Match information is unavailable.";

      return `🏆 ${player.name}
Batting: ${player.battingsummary || "-"}
Bowling: ${player.bowlingsummary || "-"}`;
    }

    // Run Rate
    if (q.includes("run rate")) {
      return `Current Run Rate: ${commentary?.miniscore?.crr || "-"}`;
    }

    // Last Wicket
    if (q.includes("last wicket")) {
      return commentary?.miniscore?.lastwkt || "No wicket information available.";
    }

    // Partnership
    if (q.includes("partnership")) {
      return `Current Partnership: ${
        commentary?.miniscore?.partnership || "-"
      }`;
    }

    // Series
    if (q.includes("series")) {
      return commentary?.matchheaders?.seriesname || "Series unavailable.";
    }

    // Match Format
    if (q.includes("format")) {
      return commentary?.matchheaders?.matchformat || "Format unavailable.";
    }

    // Match State
    if (q.includes("state") || q.includes("status")) {
      return commentary?.matchheaders?.state || "State unavailable.";
    }

    return "🤖 Sorry! I don't know that yet. Try asking:\n\n• Who won?\n• Toss\n• Run rate\n• Player of the Match\n• Last wicket\n• Partnership\n• Series";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = input;

    const botReply = getAnswer(userMessage);

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
      {
        sender: "bot",
        text: botReply,
      },
    ]);

    setInput("");
  };

  return (
    <div className="chatbot">
      <div className="chat-header">
        🤖 CricLive AI
      </div>

      <div className="chat-body">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "user-msg" : "bot-msg"}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask about this match..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatBot;