import { TOPICS } from "../constants/topics";
import { TQuestions } from "../types/question";

export type TQuestionWithOrigin = {
  question: TQuestions;
  topicId: number;
  questionIndex: number;
};

export const getAllQuestions = (): TQuestionWithOrigin[] => [...TOPICS]
  .sort((a, b) => a.id - b.id)
  .flatMap((topic) => topic.questions.map((question, questionIndex) => ({
    question,
    topicId: topic.id,
    questionIndex,
  })));
