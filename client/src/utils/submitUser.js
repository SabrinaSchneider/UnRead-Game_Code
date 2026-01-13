const API_BASE_URL =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "Localhost"
    : "GameApi";

export async function submitUser(userData, userId, playTime) {
  try {
    const payload = {
      user_id: userId,
      priming_category: userData.primingCategory,
      gender: userData.gender,
      age: userData.age,
      location: userData.location || null,
      education: userData.education || null,
      occupation: userData.occupation || null,
      play_time: playTime,
      play_time_min: Math.floor(playTime / 60),
      play_time_sec: playTime - Math.floor(playTime / 60) * 60,
    };
    const response = await fetch(`${API_BASE_URL}/save-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      console.log("User saved successfully");
    } else {
      console.error("Failed to save User");
      console.log(payload);
    }
  } catch (error) {
    console.error("Error submitting User:", error);
  }
}
