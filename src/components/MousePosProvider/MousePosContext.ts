import { createContext } from "react";

interface MousePosContextType {
  x: number;
  y: number;
}

const MousePosContext = createContext<MousePosContextType | undefined>(undefined);

export default MousePosContext;
