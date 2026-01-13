import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import gameRoutes from "./routes/gameRoutes.js";

import { fileURLToPath } from "url";
import { dirname, join } from "path";

dotenv.config({ path: "../.env" }); // richtige env einfügen

const app = express();
const PORT = process.env.S_PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(cors());
app.use(express.json());

app.use("/api/game", gameRoutes);

// Middleware für statische Dateien
app.use(express.static(path.join(__dirname, "../client/public")));

// Gebauten Vite-Client bereitstellen
app.use(express.static(path.join(__dirname, "../client/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server läuft auf Port ${PORT}`);
});
