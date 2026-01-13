import db from "../db/index.js";

export const saveDecisions = async (req, res) => {
  try {
    const { decisions, userId } = req.body;
    console.log("Received decisions:", decisions);

    // Überprüfe und speichere jede Entscheidung
    for (let decision of decisions) {
      await db.query(
        "INSERT INTO decisions (user_id, state_id, option_id, decision_name) VALUES ($1, $2, $3, $4)",
        [userId, decision.stateId, decision.optionId, decision.decisionName]
      );
    }

    res.status(200).json({ message: "Decisions saved successfully!" });
  } catch (error) {
    console.error("Error saving decisions:", error);
    res.status(500).json({ message: "Error saving decisions" });
  }
};

export const saveUser = async (req, res) => {
  try {
    const userData = req.body;
    console.log("Received user data:", userData);

    await db.query(
      "INSERT INTO users (user_id, priming_category, gender, age, location, education_level, occupation, play_time, play_time_min, play_time_sec) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
      [
        userData.user_id,
        userData.priming_category,
        userData.gender,
        userData.age,
        userData.location,
        userData.education,
        userData.occupation,
        userData.play_time,
        userData.play_time_min,
        userData.play_time_sec,
      ]
    );

    res.status(200).json({ message: "User saved successfully!" });
  } catch (error) {
    console.error("Error saving User:", error);
    console.error("Error saving User:", error.message, error.stack);

    res.status(500).json({ message: "Error saving User" });
  }
};

export const checkUserExists = async (req, res) => {
  const userId = req.params.id;

  try {
    const result = await db.query(
      "SELECT COUNT(*) FROM users WHERE user_id = $1",
      [userId]
    );
    const exists = parseInt(result.rows[0].count) > 0;
    res.status(200).json({ exists });
  } catch (error) {
    console.error("Error checking user ID:", error);
    res.status(500).json({ error: "Database error" });
  }
};
