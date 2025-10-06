import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json()); // agar bisa membaca JSON body

app.post("/subscribe", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email wajib diisi" });
  }

  fs.appendFile("gmail.txt", email + "\n", (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal menyimpan email" });
    }
    res.json({ message: "Email berhasil disimpan" });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
