import { AppContext } from "@/context/AppContext";
import { useContext } from "react";

export default function useSelectFromState() {
  const { state, dispatch } = useContext(AppContext);

  return {
    busesFavorites: state.travel.buses.favorites,
    hotelsFavorites: state.travel.hotels.favorites,
    isDarkMode: state.theme.isDarkMode,
    dispatch,
  };
}
