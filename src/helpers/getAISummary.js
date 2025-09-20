const getAISummary = async (currentWeather) => {
  const { temp_c, condition, wind_kph, humidity } = currentWeather;
  const prompt = `
    You are a creative and helpful weather assistant.
    Based on the following weather data, provide a unique and engaging summary.
    Make it sound like a friendly weather report.

    Weather Data:
    - Temperature: ${temp_c}°C
    - Condition: ${condition.text}
    - Wind Speed: ${wind_kph} kph
    - Humidity: ${humidity}%

    Your summary should be a single, short paragraph.
  `;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": process.env.REACT_APP_GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error fetching AI summary:", error);
    return "Could not generate an AI summary at this time.";
  }
};

export default getAISummary;
