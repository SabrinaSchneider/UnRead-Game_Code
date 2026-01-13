const API_BASE_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "Localhost"
    : "GameApi";

export async function submitDecisions(decisions, userId) {
  try {
    const response = await fetch(`${API_BASE_URL}/save-decisions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ decisions, userId }),
    });

    if (response.ok) {
      console.log("Decisions saved successfully");
    } else {
      console.error("Failed to save decisions");
    }
  } catch (error) {
    console.error("Error submitting decisions:", error);
  }
}
