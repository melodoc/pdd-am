type TProps = {
  selectedAnswer: number | null;
  correctAnswer: number;
  answers: string[];
  showResult?: boolean;
};

function Result({
  selectedAnswer,
  correctAnswer,
  answers,
  showResult = true,
}: TProps) {
  let content: string | null = null;

  if (showResult && selectedAnswer !== null) {
    content = selectedAnswer === correctAnswer
      ? "Правильно!"
      : `Неправильно! Правильный ответ:${answers[correctAnswer]}`;
  }

  return (
    <p
      style={{
        minHeight: "1.5em",
        margin: "1em 0",
        visibility: content ? "visible" : "hidden",
      }}
      aria-hidden={!content}
    >
      {content ?? "\u00A0"}
    </p>
  );
}

export default Result;
