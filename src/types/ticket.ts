import { TQuestions } from "./question";

export type TTicketQuestion = {
  topicId: number;
  questionIndex: number;
  question: TQuestions;
};

export type TTicket = {
  number: number;
  questions: TTicketQuestion[];
};
