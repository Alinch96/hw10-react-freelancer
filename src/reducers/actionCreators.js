import { actionTypes } from "@/data/actionTypes";

export default {
  toggleDarkMode: () => ({ type: actionTypes.TOGGLE_DARK_MODE }),
  toggleBusFavorite: (id) => ({
    type: actionTypes.BUSES_ADD_REMOVE_FAVORITE,
    payload: id,
  }),
  toggleHotelFavorite: (id) => ({
    type: actionTypes.HOTELS_ADD_REMOVE_FAVORITE,
    payload: id,
  }),
};
