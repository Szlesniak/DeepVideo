import express, { json } from "express";
import path from "path";
import { appendFileSync } from "fs";

const app = express();
const PORT = 3000;

app.use(json());

const videos = [];

app.get("/api/video", (req, res) => {
  const randomVideo = videos[Math.floor(Math.random() * videos.length)];
  res.json(randomVideo);
});

app.post("/api/rate", (req, res) => {
  const { videoId, rating } = req.body;
  if (!videoId || !rating) {
    return res.status(400).json({ message: "Missing data" });
  }

  const logLine = `$(new Date().toISOString()} | Video: ${videoId} | Rating: ${rating}\n`;
  appendFileSync("./data/rating.log", logLine);

  res.json({ message: "Rating saved" });
});
app.use(express.static(path.resolve(".")));
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
