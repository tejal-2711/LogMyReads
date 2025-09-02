import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/recommend", async (req, res) => {
  const query = req.query.q || "fiction";
  const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=5`;

  try {
    const response = await axios.get(apiUrl);
    const books = response.data.items.map((item) => ({
      id: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors,
      thumbnail: item.volumeInfo.imageLinks?.thumbnail,
    }));
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

export default router;
