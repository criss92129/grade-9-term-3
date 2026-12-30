import { useState } from "react";
import { NavContext } from "./NavContext";

/** @param {{ children: React.ReactNode }} props */
export default function NavProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <NavContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </NavContext.Provider>
  );
}