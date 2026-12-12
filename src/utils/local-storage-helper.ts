import { LOCAL_STORAGE_KEYS } from "../constants/local-storage-keys";
import { TSavedAnswers } from "../types/answers";

export const getSavedIncorrectAnswers = (): TSavedAnswers => {
  const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.answers);
  return saved ? JSON.parse(saved) : {};
};

export const saveIncorrectAnswers = (incorrectAnswers: {
    [key: number]: number[];
}) => localStorage.setItem(LOCAL_STORAGE_KEYS.answers, JSON.stringify(incorrectAnswers));

export const clearSavedIncorrectAnswers = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.answers);
};

export const getSelectedGroup = (): number | null => {
  const selectedGroup = localStorage.getItem(LOCAL_STORAGE_KEYS.selectedGroup);
  return selectedGroup ? JSON.parse(selectedGroup) : null;
};

export const saveSelectedGroup = (group: number) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.selectedGroup, JSON.stringify(group));

export const getSelectedSubGroup = (): number | null => {
  const selectedSubGroup = localStorage.getItem(LOCAL_STORAGE_KEYS.selectedSubGroup);
  return selectedSubGroup ? JSON.parse(selectedSubGroup) : null;
};

export const saveSelectedSubGroup = (subGroup: number) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.selectedSubGroup, JSON.stringify(subGroup));

export const clearSelectedSubGroup = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.selectedSubGroup);
};

export const getSelectedTicket = (): number | null => {
  const selectedTicket = localStorage.getItem(LOCAL_STORAGE_KEYS.selectedTicket);
  return selectedTicket ? JSON.parse(selectedTicket) : null;
};

export const saveSelectedTicket = (ticketNumber: number) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.selectedTicket, JSON.stringify(ticketNumber));

export const getCompletedTickets = (): number[] => {
  const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.completedTickets);
  return saved ? JSON.parse(saved) : [];
};

export const markTicketCompleted = (ticketNumber: number) => {
  const completedTickets = getCompletedTickets();
  if (completedTickets.includes(ticketNumber)) {
    return;
  }
  localStorage.setItem(
    LOCAL_STORAGE_KEYS.completedTickets,
    JSON.stringify([...completedTickets, ticketNumber]),
  );
};

const readBooleanFlag = (key: string, fallback: boolean): boolean => {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return fallback;
  }
  return JSON.parse(saved);
};

export const getTopicPanelOpen = (): boolean => readBooleanFlag(
  LOCAL_STORAGE_KEYS.topicPanelOpen,
  Boolean(getSelectedGroup()),
);

export const saveTopicPanelOpen = (isOpen: boolean) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.topicPanelOpen, JSON.stringify(isOpen));

export const getTicketPanelOpen = (): boolean => readBooleanFlag(
  LOCAL_STORAGE_KEYS.ticketPanelOpen,
  Boolean(getSelectedTicket()),
);

export const saveTicketPanelOpen = (isOpen: boolean) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.ticketPanelOpen, JSON.stringify(isOpen));

export const getRulesPanelOpen = (): boolean => readBooleanFlag(
  LOCAL_STORAGE_KEYS.rulesPanelOpen,
  false,
);

export const saveRulesPanelOpen = (isOpen: boolean) => localStorage
  .setItem(LOCAL_STORAGE_KEYS.rulesPanelOpen, JSON.stringify(isOpen));
