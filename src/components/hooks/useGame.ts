import { useContext, useEffect, useState } from "react";
import type { IMove, TGameResult } from "../../types";
import { getGameResult } from "../utils/gameLogic";
import { MovesContext } from "../providers/MovesContext";
import useHmac from "./useHmac";

const useGame = () => {
  const [playerMove, setPlayerMove] = useState<IMove | null>(null);
  const [computerMove, setComputerMove] = useState<IMove | null>(null);
  const [result, setResult] = useState<TGameResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { moves, isMovesConfigValid } = useContext(MovesContext);
  const {
    prepareComputerMove, 
    computerHmac, 
    computerSecret, 
    preparedComputerMove, 
    verifyComputerMove,
    isVerified,
    resetHmac
  } = useHmac();
  
  const resetRound = async () => {
    setPlayerMove(null);
    setComputerMove(null);
    setResult(null);

    resetHmac();
    await prepareComputerMove(moves);
    
    setIsProcessing(false);
  };
  
  const onChooseMove = (playerMove: IMove) => {
    if (!preparedComputerMove || !computerSecret || !computerHmac || isProcessing) return;

    setIsProcessing(true);
    setPlayerMove(playerMove);
    setResult(null);

    setTimeout(async () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      const isHmacValid = await verifyComputerMove();

      if (!isHmacValid) {
        setIsProcessing(false);
        return;
      }

      setComputerMove(preparedComputerMove);

      const gameResult = getGameResult(
        playerMove,
        preparedComputerMove,
        moves
      );

      setResult(gameResult);
      setIsProcessing(false);
    }, 1000);
  };

  useEffect(() => {
    const init = async () => {
      await prepareComputerMove(moves);
    };

    init();
  }, []);

  return {
    playerMove, 
    computerMove, 
    computerSecret,
    result,  
    isProcessing, 
    isVerified, 
    computerHmac,
    moves, 
    isMovesConfigValid,
    resetRound,
    onChooseMove
  };
  
};
 
export default useGame;