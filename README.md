# Weather Forecast App

A simple and elegant weather forecast application built with React and Chakra UI.

## Features

- **Current Weather:** Get the current temperature, conditions, and more for your location.
- **3-Day Forecast:** See the weather forecast for the next three days.
- **City Search:** Search for any city to get its weather forecast.
- **Celsius/Fahrenheit Toggle:** Switch between Celsius and Fahrenheit units.
- **Dark Mode:** A beautiful dark mode for comfortable viewing at night.
- **Responsive Design:** The app is fully responsive and works on all screen sizes.
- **AI-Powered Summaries:** Get unique and creative weather summaries powered by Google's Gemini AI.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/hourmeng12/weather-forecast.git
   cd weather-forecast
   ```

2. **Install dependencies:**

   ```bash
   yarn install
   # or
   npm install
   ```

3. **Set up environment variables:**

Create a `.env` file in the root of the project and add your WeatherAPI and Gemini API keys:

   ```
   REACT_APP_API_KEY=your_weatherapi_key
   REACT_APP_GEMINI_API_KEY=your_gemini_api_key
   ```

   You can get a free API key from [WeatherAPI.com](https://www.weatherapi.com/) and a Gemini API key from [Google AI Studio](https://aistudio.google.com/).

4. **Start the development server:**

   ```bash
   yarn start
   # or
   npm start
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

## Technologies Used

- [React](https://reactjs.org/)
- [Chakra UI](https://chakra-ui.com/)
- [WeatherAPI](https://www.weatherapi.com/)
- [Google Gemini](https://deepmind.google/technologies/gemini/)

## License

This project is licensed under the MIT License.
