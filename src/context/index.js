import { createContext, useState, useEffect, useReducer, useCallback } from 'react';
import { initialState } from '../state';
import { reducers } from '../state/reducers';
import { actions } from '../state/actions';

export const WeatherContext = createContext({
  state: initialState,
  isCelsius: true,
  setIsCelsius: () => {},
  getForecast: () => {},
});

const fetchWeatherData = async (destination) => {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${process.env.REACT_APP_API_KEY}&q=${destination}&days=3&aqi=no&alerts=no`
  );
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return response.json();
};

const WeatherProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducers, initialState);
  const [isCelsius, setIsCelsius] = useState(true);

  const getForecast = useCallback(async (destination = 'auto:ip') => {
    dispatch({ type: actions.setLoading, payload: true });
    try {
      const data = await fetchWeatherData(destination);
      const { current, forecast, location } = data;
      dispatch({
        type: actions.setForecast,
        payload: {
          current,
          forecast: forecast.forecastday,
          location: `${location.name}, ${location.country}`,
        },
      });
    } catch (error) {
      dispatch({ type: actions.setError, payload: error.message });
    } finally {
      dispatch({ type: actions.setLoading, payload: false });
    }
  }, []);

  useEffect(() => {
    getForecast();
  }, [getForecast]);

  return (
    <WeatherContext.Provider
      value={{ getForecast, isCelsius, setIsCelsius, state }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherProvider;
