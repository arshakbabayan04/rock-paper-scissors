import type { IMove } from "../../types";

export const generateMoveName = (names: string[], moves: IMove[]) => {
  const availableNames = names.filter((name) => !moves.some((move) => move.playerMove.toLowerCase() === name.toLowerCase()));
  const randomIndex = Math.floor(Math.random() * availableNames.length);

  if (availableNames.length === 0) {
    return `New Move ${moves.length + 1}`;
  }
  return availableNames[randomIndex];
}
