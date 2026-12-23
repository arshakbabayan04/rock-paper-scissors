import { useSortable } from "@dnd-kit/react/sortable";
import { useRef, useState } from "react";
import styles from "./MoveItem.module.css";
import { Pencil, Trash2 } from "lucide-react";

interface MoveItemProps {
  id: string;
  index: number;
  playerMove: string;
  onDelete: (id: string) => void;
  onEdit: (id: string, newName: string) => void;
}

const MoveItem = ({ id, index, playerMove, onDelete, onEdit }: MoveItemProps) => {
  const [element, setElement] = useState<Element | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [playerMoveName, setPlayerMoveName] = useState(playerMove);
  const handleRef = useRef<HTMLButtonElement | null>(null);
  const {isDragging} = useSortable({id, index, element, handle: handleRef});

  const editMove = () => {
    setPlayerMoveName(playerMove);
    setIsEditing(true);
  }

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const newName = playerMoveName.trim();
      if (newName === "") return;

      onEdit(id, newName);
      setIsEditing(false);
    } else if (e.key === "Escape") {
      setPlayerMoveName(playerMove);
      setIsEditing(false);
    }
  }

  const handleBlur = () => {
    const newName = playerMoveName.trim();
    if (newName === "") return;

    onEdit(id, newName);
    setIsEditing(false);
  }

  return ( 
    <li 
      ref={setElement} 
      className={`flex min-h-[64px] w-full max-w-[360px] items-center justify-between gap-3 px-3 sm:px-6 py-3 ${styles.moveItem}`} 
      data-shadow={isDragging || undefined}>
        {!isEditing ? (
          <span className="font-semibold tracking-wider text-white max-w-[138px] truncate">
            {playerMove}
          </span>
        ) : (
          <input
            type="text"
            value={playerMoveName}
            autoFocus
            className="w-full min-w-0 border-none bg-transparent p-0 font-semibold tracking-wider text-white outline-none"
            onChange={(e) => setPlayerMoveName(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={handleBlur}
          />
        )}
      
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className={styles.editButton}
          aria-label={`Rename ${playerMove}`}
          onClick={editMove}
        >
          <Pencil size={17} /> 
        </button>

        <button
          type="button"
          className={styles.deleteButton}
          aria-label={`Delete ${playerMove}`}
          onClick={() => onDelete(id)}
        >
          <Trash2 size={17} />
        </button>

        <button
          ref={handleRef}
          type="button"
          className={styles.handle}
          aria-label={`Drag ${playerMove}`}
        />
      </div>
    </li>
  );
}
 
export default MoveItem;