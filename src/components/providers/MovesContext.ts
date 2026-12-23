import { createContext } from "react";
import type { IMove, TypeSetState } from "../../types";

interface IMovesContext {
  moves: IMove[];
  setMoves: TypeSetState<IMove[]>;
  isMovesConfigValid: boolean;
}

export const MovesContext = createContext<IMovesContext>({} as IMovesContext);