import { useState, type ReactNode } from "react";
import { MovesContext } from "./MovesContext";
import type { IMove } from "../../types";

interface Props {
  children: ReactNode;
}

const MovesProvider = ({ children }: Props) => {
  const [moves, setMoves] = useState<IMove[]>([
    { id: '1', playerMove: "Rock" },
    { id: '2', playerMove: "Scissors" },
    { id: '3', playerMove: "Paper" },
  ]);
  const isMovesConfigValid = moves.length >= 3 && moves.length % 2 !== 0;

  return ( 
    <MovesContext.Provider value={{ moves, setMoves, isMovesConfigValid }}>
      {children}
    </MovesContext.Provider>
  );
}
 
export default MovesProvider;