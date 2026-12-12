type TProps = {
  onClearErrors: () => void;
};

function ClearErrors({ onClearErrors }: Readonly<TProps>) {
  return (
    <button
      style={{
        backgroundColor: "black",
        color: "white",
      }}
      type="button"
      onClick={onClearErrors}
    >
      🧹 Очистить все ошибки
    </button>
  );
}

export default ClearErrors;
