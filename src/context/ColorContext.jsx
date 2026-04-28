import { createContext, useContext, useState } from "react";

const DEFAULT_COLOR = "#7dd3c7";

const ColorContext = createContext();

export function ColorProvider({ children }) {
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLOR);

  return (
    <ColorContext.Provider value={{ selectedColor, setSelectedColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export function useColor() {
  return useContext(ColorContext);
}
