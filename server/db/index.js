import pg from "pg";
const { Pool } = pg;
import dotenv from "dotenv";
import path, { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, "../../.env"); // richtige env einfügen

dotenv.config({ path: envPath });

const db = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: Number(process.env.PG_PORT),
});

// Funktion zum Testen der Verbindung
const testConnection = async () => {
  try {
    const client = await db.connect();
    console.log("Datenbankverbindung erfolgreich");
    client.release();
  } catch (err) {
    console.error("Fehler bei der Datenbankverbindung:", err);
  }
};

testConnection();

export default db;
