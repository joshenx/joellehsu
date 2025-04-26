"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface CursorContextType {
  isHovering: boolean;
  setIsHovering: (isHovering: boolean) => void;
  setHoverValue: (radius: number) => void;
  hoverValue: number;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
};

const DEFAULT_VALUE = 200;
export const CursorProvider = ({ children }: { children: ReactNode }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [hoverValue, setRawHoverValue] = useState(DEFAULT_VALUE);

  const setHoverValue = (radius: number) => {
    if (radius > 0) {
      setIsHovering(true);
      setRawHoverValue(radius * 2);
    } else {
      setIsHovering(false);
      setRawHoverValue(DEFAULT_VALUE);
    }
  };

  return (
    <CursorContext.Provider
      value={{
        isHovering,
        setIsHovering: (val) => {
          setIsHovering(val);
          setRawHoverValue(DEFAULT_VALUE);
        },
        setHoverValue,
        hoverValue,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
};
