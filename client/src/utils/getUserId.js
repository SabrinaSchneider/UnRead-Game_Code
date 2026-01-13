import { v4 as uuidv4 } from "uuid";

const API_BASE_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "Localhost"
    : "GameApi";

export async function getUniqueUserId() {
  let userId;
  let exists = true;
  const maxTries = 5;
  let attempts = 0;

  while (exists && attempts < maxTries) {
    userId = uuidv4();

    try {
      const response = await fetch(`${API_BASE_URL}/check-user-id/${userId}`);
      const data = await response.json();
      exists = data.exists;
      attempts++;
    } catch (error) {
      console.error("Error checking user ID:", error);
      throw new Error("Could not verify user ID");
    }
  }

  if (exists) {
    throw new Error(
      "Failed to generate a unique user ID after several attempts."
    );
  }

  return userId;
}
