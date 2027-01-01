import { createContext, useContext } from "react";

export const ScrollContext = createContext(null);

export function useScrollNavigation() {
  return useContext(ScrollContext);
}
