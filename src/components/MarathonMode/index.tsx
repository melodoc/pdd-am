import { useCallback, useMemo } from "react";
import TrainingMode from "../TrainingMode";
import { getAllQuestions } from "../../utils/get-all-questions";

type TProps = {
  onReset: () => void;
  onSaveIncorrectAnswer: (topicId: number, questionIndex: number) => void;
};

function MarathonMode({ onReset, onSaveIncorrectAnswer }: Readonly<TProps>) {
  const marathonQuestions = useMemo(() => getAllQuestions(), []);

  const questions = useMemo(
    () => marathonQuestions.map((item) => item.question),
    [marathonQuestions],
  );

  const resolveSaveTarget = useCallback(
    (currentIndex: number) => {
      const origin = marathonQuestions[currentIndex];
      return {
        topicId: origin.topicId,
        questionIndex: origin.questionIndex,
      };
    },
    [marathonQuestions],
  );

  return (
    <TrainingMode
      questions={questions}
      topicId={0}
      onResetTopic={onReset}
      onSaveIncorrectAnswer={onSaveIncorrectAnswer}
      resolveSaveTarget={resolveSaveTarget}
      progressLabel="Марафон"
      navigateByListIndex
    />
  );
}

export default MarathonMode;
