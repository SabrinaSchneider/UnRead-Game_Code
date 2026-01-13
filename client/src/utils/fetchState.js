// client/src/utils/fetchState.js

const API_BASE_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "Localhost"
    : "GameApi";

export const fetchState = async (stateId) => {
  const response = await fetch(`${API_BASE_URL}/states/${stateId}`);
  if (!response.ok) {
    throw new Error(`Fehler beim Abrufen des States ${response.status}`);
  }
  return response.json();
};
