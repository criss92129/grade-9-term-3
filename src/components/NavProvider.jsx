import { useState, useRef } from "react";
import { NavContext } from "./NavContext";

/** @param {{ children: React.ReactNode }} props */
export default function NavProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const scrollLeftRef = useRef(0);

  return (
    <NavContext.Provider value={{ isOpen, setIsOpen, scrollLeftRef }}>
      {children}
    </NavContext.Provider>
  );
}