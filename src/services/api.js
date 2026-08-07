

import axios from "axios";

const API_KEY = import.meta.env.VITE_RAPID_API_KEY;

const api = axios.create({
  baseURL: "https://cricbuzz-cricket2.p.rapidapi.com",
  headers: {
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": "cricbuzz-cricket2.p.rapidapi.com",
  },
});

// ======================
// LIVE MATCHES
// ======================

export const getLiveMatches = async () => {
  try {
    const res = await api.get("/matches/v1/live");

    let matches = [];

    res.data.typeMatches?.forEach((type) => {
      type.seriesMatches?.forEach((series) => {
        if (series.seriesAdWrapper?.matches) {
          matches.push(...series.seriesAdWrapper.matches);
        }
      });
    });

    console.log("LIVE MATCHES:", matches);

    return matches;
  } catch (err) {
    console.error("Live Matches Error:", err);
    return [];
  }
};

// ======================
// UPCOMING MATCHES
// ======================

export const getUpcomingMatches = async () => {
  try {
    const res = await api.get("/matches/v1/upcoming");

    let matches = [];

    res.data.typeMatches?.forEach((type) => {
      type.seriesMatches?.forEach((series) => {
        if (series.seriesAdWrapper?.matches) {
          matches.push(...series.seriesAdWrapper.matches);
        }
      });
    });

    console.log("UPCOMING MATCHES:", matches);

    return matches;
  } catch (err) {
    console.error("Upcoming Matches Error:", err);
    return [];
  }
};

// ======================
// RECENT MATCHES
// ======================

export const getRecentMatches = async () => {
  try {
    const res = await api.get("/matches/v1/recent");

    let matches = [];

    res.data.typeMatches?.forEach((type) => {
      type.seriesMatches?.forEach((series) => {
        if (series.seriesAdWrapper?.matches) {
          matches.push(...series.seriesAdWrapper.matches);
        }
      });
    });

    console.log("RECENT MATCHES:", matches);

    return matches;
  } catch (err) {
    console.error("Recent Matches Error:", err);
    return [];
  }
};

// ======================
// MATCH INFO
// ======================

export const getMatchInfo = async (matchId) => {
  try {
    const res = await api.get(`/mcenter/v1/${matchId}`);

    console.log("MATCH INFO:", res.data);

    return res.data;
  } catch (err) {
    console.error("Match Info Error:", err);
    return null;
  }
};

// ======================
// SCORECARD
// ======================

export const getMatchScorecard = async (matchId) => {
  try {
    const res = await api.get(`/mcenter/v1/${matchId}/scard`);

    console.log("SCORECARD:", res.data);

    return res.data;
  } catch (err) {
    console.error("Scorecard Error:", err);
    return null;
  }
};

// ======================
// COMMENTARY
// ======================

export const getCommentary = async (matchId) => {
  try {
    const res = await api.get(`/mcenter/v1/${matchId}/comm`);

    console.log("COMMENTARY:", res.data);

    return res.data;
  } catch (err) {
    console.error("Commentary Error:", err);
    return null;
  }
};

// ======================
// NEWS
// ======================

export const getNews = async () => {
  try {
    const res = await api.get("/news/v1/index");

    console.log("NEWS:", res.data);

    return res.data.storyList || [];
  } catch (err) {
    console.error("News Error:", err);
    return [];
  }
};