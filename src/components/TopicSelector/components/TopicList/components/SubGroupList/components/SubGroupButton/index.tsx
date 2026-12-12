import { memo, useMemo } from "react";
import { getDeclension } from "../../../../../../../../utils/get-declension";
import { QUESTIONS_FORMS } from "../../../../constants/questions-forms";
import { TTopic } from "../../../../../../../../constants/topics";
import { getSelectedSubGroup } from "../../../../../../../../utils/local-storage-helper";

type TProps = {
  topic: TTopic;
  onClick: (id: number) => void;
};

const getQuestionNumber = (questionText: string): number | null => {
  const match = questionText.match(/^(\d+)\./);
  return match ? Number(match[1]) : null;
};

export const SubGroupButton = memo(
  ({ topic, onClick }: TProps) => {
    const selected = getSelectedSubGroup() === topic.id;

    const questionRangeLabel = useMemo(() => {
      if (topic.questions.length === 0) {
        return null;
      }

      const first = getQuestionNumber(topic.questions[0].question);
      const last = getQuestionNumber(
        topic.questions[topic.questions.length - 1].question,
      );

      if (first === null || last === null) {
        return null;
      }

      return first === last ? `вопрос ${first}` : `вопросы ${first}–${last}`;
    }, [topic.questions]);

    return (
      <button
        type="button"
        style={{
          minWidth: 0,
          width: "100%",
          textAlign: "left",
          backgroundColor: selected ? "rgb(9, 115, 9)" : "#1a1a1a",
        }}
        onClick={() => onClick(topic.id)}
      >
        <span>{topic.subGroupName}</span>
        {questionRangeLabel && (
          <span style={{ marginLeft: "8px" }}>
            {`· ${questionRangeLabel}`}
          </span>
        )}
        <span style={{ marginLeft: "8px" }}>
          {`(${getDeclension(topic.questions.length, QUESTIONS_FORMS)})`}
        </span>
      </button>
    );
  },
);
