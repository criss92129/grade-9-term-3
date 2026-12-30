import { createContext, useContext } from "react";

export const NavContext = createContext({
  isOpen: false,
  /** @type {React.Dispatch<React.SetStateAction<boolean>>} */
  setIsOpen: () => {},
});

export function useNav() {
  return useContext(NavContext);
}