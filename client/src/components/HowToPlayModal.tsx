import { useContext, useEffect, useState } from "react";

// context
import { GlobalStateContext } from "@/context/GlobalContext";

// assets
import howToImage from "@/assets/howTo.png";

/**
 * How to Play image. Opens on its own once, on the player's first open of Birdwatch in this world,
 * and again whenever `open` is set (the "?" header button).
 * Rendered by PageContainer so every drawer has it, since a player may click a bird spot before the key asset.
 */
export const HowToPlayModal = ({ open = false, onClose }: { open?: boolean; onClose?: () => void }) => {
  const { gameState } = useContext(GlobalStateContext);
  const [dismissed, setDismissed] = useState(false);
  const isOpen = open || (Boolean(gameState?.showInstructions) && !dismissed);

  const close = () => {
    setDismissed(true);
    onClose?.();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="bw-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="How to play Birdwatch"
      onClick={close}
    >
      <div className="bw-modal bw-howto" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="bw-modal__close" onClick={close} aria-label="Close">
          ✕
        </button>
        <img
          className="bw-howto__image"
          src={howToImage}
          alt="How to play Birdwatch: visit bird spots, identify the bird from three choices, and fill your Field Guide."
        />
      </div>
    </div>
  );
};

export default HowToPlayModal;
