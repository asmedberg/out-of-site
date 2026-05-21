"use client";
import { useContext } from "react";
import MousePosContext from "./MousePosContext";

export const useMousePos = () => {
  const context = useContext(MousePosContext);

  if (!context) {
    throw new Error("useMousePos must be used within the MousePosProvider");
  }

  return context;
};
