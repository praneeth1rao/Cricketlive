import React, { useEffect, useState } from "react";
import { getNews } from "../services/api";
import "../styles/News.css";

function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    const data = await getNews();

    const stories = data
      .filter((item) => item.story)
      .map((item) => item.story);

    setNews(stories);
  };

  return (
    <div className="news-page">
      <h1 className="news-title">📰 Latest Cricket News</h1>

      <div className="news-grid">
        {news.map((story) => (
          <div className="news-card" key={story.id}>
            <img
              src={
                story.imageId
                  ? `https://static.cricbuzz.com/a/img/v1/420x235/i1/c${story.imageId}/image.jpg`
                  : "https://via.placeholder.com/420x235?text=Cricket+News"
              }
              alt={story.hline}
            />

            <div className="news-content">
              <h2>{story.hline}</h2>

              <p>{story.intro || "Click Read More to view full article."}</p>

              <p className="news-date">
                {new Date(Number(story.pubTime)).toLocaleString()}
              </p>

              <a
                href={`https://www.cricbuzz.com/cricket-news/${story.id}`}
                target="_blank"
                rel="noreferrer"
                className="news-btn"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default News;