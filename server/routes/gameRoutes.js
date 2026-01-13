import express from "express";
import db from "../db/index.js";
import { saveDecisions } from "../controllers/gameController.js";
import { saveUser } from "../controllers/gameController.js";
import { checkUserExists } from "../controllers/gameController.js";

const router = express.Router();

// Helper-Funktion zum Abrufen eines States
async function getState(id) {
  try {
    const result = await db.query("SELECT * FROM states WHERE state_id = $1", [
      id,
    ]);
    if (result.rows.length > 0) {
      return { success: true, state: result.rows[0] };
    } else {
      return { success: false, message: "State not found" };
    }
  } catch (error) {
    console.error("Fehler bei der Datenbankverbindung:", error);
    return { success: false, message: "Internal server error" };
  }
}

// Route zum Abrufen von State-Inhalten
router.get("/states/:id", async (req, res) => {
  const { id } = req.params;
  console.log(`Anfrage erhalten für State ID: ${id}`);

  const stateData = await getState(id); // getState wird aufgerufen
  if (stateData.success) {
    console.log("Send State");
    res.json(stateData.state);
  } else {
    console.log("State not found");
    res
      .status(stateData.message === "State not found" ? 404 : 500)
      .json({ message: stateData.message });
  }
});

router.post("/save-user", saveUser);

router.post("/save-decisions", saveDecisions);

router.get("/check-user-id/:id", checkUserExists);

export default router;
