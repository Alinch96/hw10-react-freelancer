import { AppContext } from "@/context/AppContext";
import { useEffect, useReducer } from "react";
import rootReducer from "@/reducers/rootReducer";

const INITIAL_STATE = {
  travel: {
    buses: {
      favorites: [],
    },
    hotels: {
      favorites: [],
    },
  },
  theme: {
    isDarkMode: false,
  },
};

function init(initialState) {
  const savedState = localStorage.getItem("app-state");
  return savedState !== null ? JSON.parse(savedState) : initialState;
}

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(rootReducer, INITIAL_STATE, init);
  const isDarkMode = state.theme.isDarkMode;

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark-theme");
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
      root.classList.remove("dark-theme");
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem("app-state", JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
