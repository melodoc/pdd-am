import { useCallback, useMemo, useState } from "react";
import { TICKETS } from "../../constants/tickets";
import { markTicketCompleted } from "../../utils/local-storage-helper";
import AnswerList from "../TrainingMode/components/AnswerList";
import Result from "../TrainingMode/components/Result";
import QuestionImage from "../TrainingMode/components/Image";

type TProps = {
  ticketNumber: number;
  onReset: () => void;
  onSaveIncorrectAnswer: (topicId: number, questionIndex: number) => void;
};

function TicketExamMode({
  ticketNumber,
  onReset,
  onSaveIncorrectAnswer,
}: Readonly<TProps>) {
  const ticket = useMemo(
    () => TICKETS.find((item) => item.number === ticketNumber) ?? null,
    [ticketNumber],
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [isExamFinished, setIsExamFinished] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(
    () => new Set(),
  );

  const handleAnswerClick = useCallback(
    (index: number) => {
      if (!ticket || answeredQuestions.has(currentQuestion)) {
        return;
      }

      const ticketQuestion = ticket.questions[currentQuestion];
      const isCorrect = index === ticketQuestion.question.correctAnswer;

      setSelectedAnswer(index);
      setShowResult(true);
      setAnsweredQuestions((prev) => new Set(prev).add(currentQuestion));

      if (isCorrect) {
        setCorrectCount((prev) => prev + 1);
      } else {
        setIncorrectCount((prev) => prev + 1);
        onSaveIncorrectAnswer(ticketQuestion.topicId, ticketQuestion.questionIndex);
      }
    },
    [answeredQuestions, currentQuestion, onSaveIncorrectAnswer, ticket],
  );

  const handleNextQuestionClick = useCallback(() => {
    if (!ticket) {
      return;
    }

    if (currentQuestion >= ticket.questions.length - 1) {
      markTicketCompleted(ticketNumber);
      setIsExamFinished(true);
      return;
    }

    setShowResult(false);
    setSelectedAnswer(null);
    setCurrentQuestion((prev) => prev + 1);
  }, [currentQuestion, ticket, ticketNumber]);

  if (!ticket) {
    return (
      <div>
        <p>Билет не найден.</p>
        <button type="button" onClick={onReset}>
          🎫 К списку билетов
        </button>
      </div>
    );
  }

  if (isExamFinished) {
    return (
      <div>
        <h2>{`Билет №\u00A0${ticketNumber} · Результат`}</h2>
        <p>{`Правильных ответов: ${correctCount}`}</p>
        <p>{`Ошибок: ${incorrectCount}`}</p>
        <button type="button" onClick={onReset}>
          🎫 К списку билетов
        </button>
      </div>
    );
  }

  const {
    question,
    imageUrl,
    answers,
    correctAnswer,
  } = ticket.questions[currentQuestion].question;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: window.innerWidth < 900 ? "1fr" : "minmax(900px, 1fr)",
        width: "100%",
      }}
    >
      <div>
        <h2>
          {`Билет №\u00A0${ticketNumber} · Вопрос ${currentQuestion + 1} из ${ticket.questions.length}`}
        </h2>
        <h3
          style={{
            fontWeight: 500,
            fontSize: "1.15em",
            textAlign: "left",
          }}
        >
          {question.replace(/^\d+\.\s*/, "")}
        </h3>
        <QuestionImage imageUrl={imageUrl} />
        <AnswerList
          answers={answers}
          correctAnswer={correctAnswer}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          onAnswerClick={handleAnswerClick}
          onNextQuestionClick={handleNextQuestionClick}
        />
        <Result
          selectedAnswer={selectedAnswer}
          correctAnswer={correctAnswer}
          answers={answers}
          showResult={showResult}
        />
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginTop: "24px",
            flexDirection: "column",
          }}
        >
          <button
            type="button"
            onClick={handleNextQuestionClick}
            disabled={!showResult}
            style={{
              visibility: showResult ? "visible" : "hidden",
            }}
            aria-hidden={!showResult}
            tabIndex={showResult ? 0 : -1}
          >
            {currentQuestion >= ticket.questions.length - 1
              ? "📊 Показать результат"
              : "➡️ Следующий вопрос"}
          </button>
          <button type="button" onClick={onReset}>
            🎫 К списку билетов
          </button>
        </div>
      </div>
    </div>
  );
}

export default TicketExamMode;
