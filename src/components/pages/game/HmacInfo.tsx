import { useEffect } from "react";

interface HmacInfoProps {
  computerHmac: string | null;
  computerMove: string | null;
  computerMoveId: string | undefined;
  computerSecret: string | null;
  onClose: () => void;
}

const HmacInfo = ({
  computerHmac,
  computerMove,
  computerSecret,
  computerMoveId,
  onClose,
}: HmacInfoProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!computerHmac) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#111827] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-wider text-white">
            FAIR PLAY VERIFICATION
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 transition hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <p className="mb-2 text-xs tracking-widest text-gray-400">
          COMPUTER COMMITMENT (HMAC)
        </p>

        <p className="break-all rounded-lg bg-white/[0.04] p-3 font-mono text-xs text-cyan-400">
          {computerHmac}
        </p>

        {computerMove && computerSecret && (
          <div className="mt-5 border-t border-white/10 pt-5">
            <p className="mb-2 text-xs tracking-widest text-gray-400">
              COMPUTER MOVE
            </p>

            <p className="mb-4 font-semibold text-white">
              {computerMove}
            </p>

            <p className="mb-2 text-xs tracking-widest text-gray-400">
              COMPUTER MOVE ID
            </p>

            <p className="mb-4 font-semibold text-white">
              {computerMoveId}
            </p>

            <p className="mb-2 text-xs tracking-widest text-gray-400">
              SECRET
            </p>

            <p className="break-all rounded-lg bg-white/[0.04] p-3 font-mono text-xs text-cyan-400">
              {computerSecret}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HmacInfo;