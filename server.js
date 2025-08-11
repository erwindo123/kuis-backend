const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000; // Gunakan port dari environment hosting

app.use(cors());
app.use(bodyParser.json());

// Endpoint GET soal dari soal.json
app.get("/api/questions", (req, res) => {
  const soalPath = path.join(__dirname, "data", "soal.json");
  fs.readFile(soalPath, "utf8", (err, data) => {
    if (err) {
      console.error("❌ Gagal membaca soal.json:", err);
      return res.status(500).send("Gagal membaca soal");
    }
    try {
      const jsonData = JSON.parse(data);
      res.send(jsonData);
    } catch (parseErr) {
      console.error("❌ Gagal parsing JSON soal:", parseErr);
      res.status(500).send("Format soal.json tidak valid");
    }
  });
});

// Endpoint POST untuk menyimpan hasil ke hasil.json
app.post("/api/hasil", (req, res) => {
  const hasilPath = path.join(__dirname, "data", "hasil.json");
  const hasilBaru = req.body;

  fs.readFile(hasilPath, "utf8", (err, data) => {
    let hasilSebelumnya = [];

    if (!err) {
      try {
        hasilSebelumnya = JSON.parse(data);
      } catch (e) {
        console.error("❌ Gagal parsing hasil.json:", e);
      }
    }

    hasilSebelumnya.push(hasilBaru);

    fs.writeFile(hasilPath, JSON.stringify(hasilSebelumnya, null, 2), (err) => {
      if (err) {
        console.error("❌ Gagal menyimpan hasil:", err);
        return res.status(500).json({ pesan: "Gagal menyimpan hasil" });
      }

      console.log("✅ Hasil berhasil disimpan:", hasilBaru);
      res.json({ pesan: "Berhasil disimpan" });
    });
  });
});

// Jalankan server
console.log("Mempersiapkan server...");
app.listen(PORT, () => {
  console.log(`🚀 Server backend aktif di http://localhost:${PORT}`);
});
