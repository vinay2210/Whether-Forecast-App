import { actions } from './actions';

export const reducers = (state, action) => {
  switch (action.type) {
    case actions.setForecast:
      const { current, forecast, location } = action.payload;
      return {
        ...state,
        current,
        forecast,
        location,
        error: null,
      };
    case actions.setLoading:
      return {
        ...state,
        isLoading: action.payload,
      };
    case actions.setError:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
};
