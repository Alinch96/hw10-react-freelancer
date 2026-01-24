import { actionTypes } from "@/data/actionTypes";

const busesReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.BUSES_ADD_REMOVE_FAVORITE:
      if (state.favorites.includes(action.payload)) {
        return {
          favorites: state.favorites.filter((id) => id !== action.payload),
        };
      }
      return { favorites: [action.payload, ...state.favorites] };
    default:
      return state;
  }
};

const hotelsReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.HOTELS_ADD_REMOVE_FAVORITE:
      if (state.favorites.includes(action.payload)) {
        return {
          favorites: state.favorites.filter((id) => id !== action.payload),
        };
      }
      return { favorites: [action.payload, ...state.favorites] };
    default:
      return state;
  }
};

const travelReducer = (state, action) => {
  return {
    buses: busesReducer(state.buses, action),
    hotels: hotelsReducer(state.hotels, action),
  };
};

export default travelReducer;
