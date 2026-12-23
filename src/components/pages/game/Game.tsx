import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import useGame from "../../hooks/useGame";
import { useEffect, useState } from "react";
import HmacInfo from "./HmacInfo";

const Game = () => {
  const navigate = useNavigate();
  const [isHmacModalOpen, setIsHmacModalOpen] = useState(false);

  const {
    playerMove, 
    computerMove, 
    result,  
    isProcessing, 
    isVerified, 
    computerHmac,
    computerSecret,
    moves, 
    isMovesConfigValid,
    resetRound,
    onChooseMove
  } = useGame();

  useEffect(() => {
    if (result !== 'win') return;

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
    });

  }, [result]);

  return (
    <section className="flex flex-col min-h-screen w-full items-center justify-center px-4 py-5 sm:py-10">
      <div className="w-full max-w-4xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="mb-6 sm:mb-12 text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.35em] text-cyan-400">
            THE BATTLE BEGINS
          </p>

          <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-white sm:text-4xl">
            MAKE YOUR MOVE
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Choose your move and challenge the computer
          </p>

          <button
            onClick={() => setIsHmacModalOpen(true)}
            className="mt-3 text-xs text-gray-400 transition hover:text-cyan-400 cursor-pointer"
          >
            How is fairness verified?
          </button>
        </div>

        <div className="mb-6 sm:mb-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
          <div className="flex min-h-[160px] sm:min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-5">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              YOU
            </p>
            <div className="flex h-14 sm:h-20 w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <span className="text-lg font-bold tracking-wider text-white">
                {playerMove ? playerMove.playerMove : "Waiting..."}
              </span>
            </div>
          </div>

          <div className="flex min-h-[160px] sm:min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border border-purple-400/20 bg-purple-400/[0.04] p-5">
            <p className="text-sm font-semibold tracking-[0.25em] text-purple-400">
              COMPUTER
            </p>
            <div className="flex h-14 sm:h-20 w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
              <span className="text-lg font-bold tracking-wider text-white">
                {computerMove ? computerMove.playerMove : "Waiting..."}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-6 sm:mb-12 flex min-h-[60px] sm:min-h-[70px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02]">
          <p
            className={`text-sm text-center sm:text-lg font-semibold tracking-widest ${
              result === "win"
                ? "text-green-400"
                : result === "lose"
                  ? "animate-pulse text-red-400"
                  : result === "draw"
                    ? "text-yellow-400"
                    : "text-gray-500"
            }`}
          >
            {!result
              ? "YOUR RESULT WILL APPEAR HERE"
              : result === "win"
                ? "YOU WIN!"
                : result === "lose"
                  ? "YOU LOSE!"
                  : "DRAW!"}
          </p>
        </div>

        {!isMovesConfigValid && (
          <div className="mb-5 text-center text-sm text-red-400">
            <p>Moves count must be odd and at least 3 to start the game.</p>
            <button
              onClick={() => navigate("/game-settings")}
              className="mt-2 text-cyan-400 underline hover:text-cyan-300 cursor-pointer"
            >
              Go to Game Settings
            </button>
          </div>
        )}

        <div>
          <div className="mb-5 text-center">
            <p className="text-sm font-medium tracking-[0.3em] text-cyan-400">
              AVAILABLE MOVES
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {moves.map((move) => (
              <button
                key={move.id}
                type="button"
                disabled={!isMovesConfigValid || isProcessing || !computerHmac || !!result}
                onClick={() => onChooseMove(move)}
                className="min-h-[64px] rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-semibold tracking-wider text-gray-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400 cursor-pointer transition-all duration-150 active:scale-95 active:bg-cyan-400/20 active:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-40 truncate"
              >
                {move.playerMove}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col-reverse sm:flex-row gap-2 w-full justify-between items-center">
          {isVerified !== null && (
            <p className={isVerified ? "text-green-400" : "text-red-400"}>
              {isVerified ? "HMAC VERIFIED ✓" : "HMAC VERIFICATION FAILED ✗"}
            </p>
          )}
          <div className="bottom-btns flex gap-2 sm:ml-auto">
            {result && (
              <button
                onClick={resetRound}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-8 py-3 text-sm font-semibold tracking-widest text-gray-400 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400 cursor-pointer"
              >
                TRY AGAIN
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-xl border border-white/10 bg-white/[0.05] px-8 py-3 text-sm font-semibold tracking-widest text-gray-400 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400 cursor-pointer"
            > 
              BACK
            </button>
          </div>
        </div>

      </div>
      {isHmacModalOpen && (
        <HmacInfo
          computerHmac={computerHmac}
          computerMove={computerMove?.playerMove ?? null}
          computerMoveId={computerMove?.id}
          computerSecret={computerSecret}
          onClose={() => setIsHmacModalOpen(false)}
        />
      )}
    </section>
  );
}
 
export default Game;