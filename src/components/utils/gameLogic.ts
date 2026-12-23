import type { IMove, TGameResult } from "../../types"

export const getGameResult = (playerMove: IMove, computerMove: IMove, moves: IMove[]): TGameResult => {
  const playerMoveIndex = moves.findIndex((move) => move.id === playerMove?.id);
  const winningMovesCount = (moves.length - 1) / 2;
  
  const playerWinMoves = [
    ...moves,
    ...moves
  ].slice(playerMoveIndex + 1, playerMoveIndex + winningMovesCount + 1);

  if (playerMove.id === computerMove.id) {
    return 'draw';
  }

  if (playerWinMoves.some((move) => move.id === computerMove.id)) {
    return 'win';
  }

  return 'lose';
}