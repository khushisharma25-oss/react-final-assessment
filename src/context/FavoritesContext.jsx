import { createContext, useReducer } from "react";

export const FavoritesContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      if (state.find((coin) => coin.id === action.payload.id)) {
        return state.filter((coin) => coin.id !== action.payload.id);
      }
      return [...state, action.payload];

    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(reducer, []);

  return (
    <FavoritesContext.Provider value={{ favorites, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
}