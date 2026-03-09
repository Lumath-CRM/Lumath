import express from "express";

const app = express()
const PORT = process.env.PORT || 9000;

app.get('/', (req, res) => {
  res.json({ message: "Hello!", status: "Ready" });
});

app.listen(PORT, () => {
  console.log(`Unfortunate the server is running on http://localhost:${PORT}`);
});