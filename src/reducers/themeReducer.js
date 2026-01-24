import { actionTypes } from "@/data/actionTypes";

 const themeReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.TOGGLE_DARK_MODE:
      return { isDarkMode: !state.isDarkMode };
    default:
      return state;
  }
};

export default themeReducer;