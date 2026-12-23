import { useState } from "react";
import type { IMove } from "../../types";
import { createHmac, generateSecret, verifyHmac } from "../utils/hmac";

const useHmac = () => {
  const [computerSecret, setComputerSecret] = useState<string | null>(null);
  const [computerHmac, setComputerHmac] = useState<string | null>(null);
  const [preparedComputerMove, setPreparedComputerMove] = useState<IMove | null>(null);
  const [isVerified, setIsVerified] = useState<boolean | null>(null);

  const prepareComputerMove = async (moves: IMove[]) => {
    if (moves.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * moves.length);
    const selectedMove = moves[randomIndex];

    const secret = generateSecret();
    const hmac = await createHmac(secret, selectedMove.id);

    setPreparedComputerMove(selectedMove);
    setComputerSecret(secret);
    setComputerHmac(hmac);
  };

  const verifyComputerMove = async () => {
    if (!computerSecret || !preparedComputerMove || !computerHmac) {
      return false;
    }

    const isValid = await verifyHmac(
      computerSecret,
      preparedComputerMove.id,
      computerHmac
    );

    setIsVerified(isValid);

    return isValid;
  };

  const resetHmac = () => {
    setComputerSecret(null);
    setComputerHmac(null);
    setPreparedComputerMove(null);
    setIsVerified(null);
  };

  return {
    isVerified,
    preparedComputerMove,
    verifyComputerMove,
    prepareComputerMove,
    computerSecret,
    computerHmac,
    resetHmac
  };

}
 
export default useHmac;