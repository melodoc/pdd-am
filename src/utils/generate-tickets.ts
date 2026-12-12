import { TTopic } from "../constants/topics";
import { TTicket, TTicketQuestion } from "../types/ticket";

const QUESTIONS_PER_TICKET = 20;

type TRankedQuestion = TTicketQuestion & { rank: number };

/**
 * Builds exam tickets of 20 unique questions each.
 *
 * Questions are ranked within their subgroup as (index + 0.5) / size, then
 * sorted globally. Chunking that sequence keeps each ticket close to bank
 * proportions and spreads rare subgroups evenly (e.g. 0.2/ticket → every 5th).
 * If the bank size is not divisible by 20, the last ticket is padded with
 * questions from earlier tickets (no duplicates inside a ticket).
 */
export const generateTickets = (topics: TTopic[]): TTicket[] => {
  const pools = [...topics]
    .filter((topic) => topic.questions.length > 0)
    .sort((a, b) => a.id - b.id);

  const ranked: TRankedQuestion[] = [];

  pools.forEach((topic) => {
    const { length: size } = topic.questions;
    topic.questions.forEach((question, questionIndex) => {
      ranked.push({
        topicId: topic.id,
        questionIndex,
        question,
        rank: (questionIndex + 0.5) / size,
      });
    });
  });

  const total = ranked.length;
  if (total === 0) {
    return [];
  }

  ranked.sort((a, b) => {
    if (a.rank !== b.rank) {
      return a.rank - b.rank;
    }
    if (a.topicId !== b.topicId) {
      return a.topicId - b.topicId;
    }
    return a.questionIndex - b.questionIndex;
  });

  const tickets: TTicketQuestion[][] = [];
  for (let i = 0; i < ranked.length; i += QUESTIONS_PER_TICKET) {
    tickets.push(
      ranked.slice(i, i + QUESTIONS_PER_TICKET).map(({ topicId, questionIndex, question }) => ({
        topicId,
        questionIndex,
        question,
      })),
    );
  }

  tickets.forEach((ticket, ticketIndex) => {
    if (ticket.length >= QUESTIONS_PER_TICKET) {
      return;
    }

    const usedKeys = new Set(
      ticket.map((item) => `${item.topicId}:${item.questionIndex}`),
    );

    for (let src = 0; src < tickets.length; src += 1) {
      if (src !== ticketIndex) {
        for (let q = 0; q < tickets[src].length; q += 1) {
          const candidate = tickets[src][q];
          const key = `${candidate.topicId}:${candidate.questionIndex}`;
          if (!usedKeys.has(key)) {
            ticket.push(candidate);
            usedKeys.add(key);
            if (ticket.length >= QUESTIONS_PER_TICKET) {
              return;
            }
          }
        }
      }
    }
  });

  return tickets.map((questions, index) => ({
    number: index + 1,
    questions,
  }));
};
