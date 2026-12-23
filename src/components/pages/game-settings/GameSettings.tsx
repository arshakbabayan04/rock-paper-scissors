import { DragDropProvider } from "@dnd-kit/react";
import { MovesContext } from "../../providers/MovesContext";
import { useContext, useRef } from "react";
import { move } from "@dnd-kit/helpers";
import MoveItem from "./MoveItem";
import { useNavigate } from "react-router";
import styles from "./GameSettings.module.css";
import { generateMoveName } from "../../utils/generateMoveName";
import { MOVE_NAMES } from "../../../move-names.data";

const GameSettings = () => {
  const { moves, setMoves } = useContext(MovesContext);
  const navigate = useNavigate();
  const endRef = useRef<HTMLLIElement | null>(null);

  const handleAddMove = () => {
    const newMoveName = generateMoveName(MOVE_NAMES, moves);
    const newMove = { id: crypto.randomUUID(), playerMove: newMoveName };
    setMoves((prevMoves) => [...prevMoves, newMove]);

    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  const handleDelete = (id: string) => {
    setMoves((prevMoves) =>
      prevMoves.filter((move) => move.id !== id)
    );
  };

  const handleEdit = (id: string, newName: string) => {
    setMoves((prevMoves) =>
      prevMoves.map((move) => (move.id === id ? { ...move, playerMove: newName } : move))
    );
  };

  return ( 
    <section className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="w-[90%] sm:w-[60%] lg:w-[40%] rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium tracking-[0.35em] text-cyan-400">
            Settings
          </p>

          <h2 className="text-2xl font-black tracking-wider text-white">
            Here you can customize your moves or add new ones
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Moves count must be odd <br /> and greater than or equal to 3 to start the game
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <DragDropProvider
            onDragEnd={(event) => {
              setMoves((items) => move(items, event))
            }}
          >
            <ul className={`moves-list flex max-h-[250px] overflow-y-auto flex-col items-center gap-3 px-0 sm:px-4 pr-2 m-0 list-none ${styles["moves-list"]}`}>
              {moves.map((move, index) => (
                <MoveItem 
                  key={move.id} 
                  id={move.id} 
                  index={index} 
                  playerMove={move.playerMove}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
              <li ref={endRef} />
            </ul>
          </DragDropProvider>
        </div>

        <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleAddMove}
          className="flex-1 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400/20 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-150 active:scale-95 active:bg-cyan-400/20 active:border-cyan-400"
        >
          + Add Move
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex-1 rounded-xl border border-white/10 px-4 py-3 font-semibold text-gray-300 transition hover:border-white/30 hover:text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        >
          ← Back
        </button>
      </div>

      </div>
    </section>
   );
}
 
export default GameSettings;