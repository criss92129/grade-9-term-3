import { createContext, useContext } from "react";

export const NavContext = createContext({
  isOpen: false,
  /** @type {React.Dispatch<React.SetStateAction<boolean>>} */
  setIsOpen: () => {},
  /** @type {React.MutableRefObject<number>} */
  scrollLeftRef: { current: 0 },
  theme: "light",
  /** @type {React.Dispatch<React.SetStateAction<string>>} */
  setTheme: () => {}
});

export function useNav() {
  return useContext(NavContext);
}