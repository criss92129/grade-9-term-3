import { useState, useRef } from "react";
import { NavContext } from "./NavContext";

/** @param {{ children: React.ReactNode }} props */
export default function NavProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("darkmode");
    return saved ?? "light";
  });
  const scrollLeftRef = useRef(0);

  return (
    <NavContext.Provider value={{ isOpen, setIsOpen, scrollLeftRef, theme, setTheme }}>
      {children}
    </NavContext.Provider>
  );
}