export const AdminIconButton = ({
  setShowSettings,
  showSettings,
}: {
  setShowSettings: (value: boolean) => void;
  showSettings: boolean;
}) => {
  return (
    <button
      className="absolute right-12 top-3 width-10 height-10 bg-transparent text-3xl border-transparent cursor-pointer"
      onClick={() => setShowSettings(showSettings)}
    >
      {showSettings ? "←" : "⚙"}
    </button>
  );
};

export default AdminIconButton;
