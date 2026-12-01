/** "?" button shown to every player in the page header; opens the How to Play modal. Sits left of the admin gear when it is present. */
export const HowToIconButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      type="button"
      className="absolute right-4 mt-1 bg-transparent text-xl bw-btn-icon max-w-fit cursor-pointer"
      onClick={onClick}
      aria-label="How to play"
      title="How to play"
    >
      ?
    </button>
  );
};

export default HowToIconButton;
