import { useCallback, useEffect, useState } from "react";
import TrainingMode from "../TrainingMode";
import TopicSelector from "../TopicSelector";
import TroubleshootingMode from "../TroubleshootingMode";
import TicketSelector from "../TicketSelector";
import TicketExamMode from "../TicketExamMode";
import MarathonMode from "../MarathonMode";
import { TQuestions } from "../../types/question";
import { TSavedAnswers } from "../../types/answers";
import { TOPICS_MAP } from "../../constants/topics";
import { isNullable } from "../../utils/is-nullable";
import {
  clearSavedIncorrectAnswers,
  getSavedIncorrectAnswers,
  getSelectedGroup,
  getSelectedTicket,
  saveIncorrectAnswers,
} from "../../utils/local-storage-helper";
import Header from "../Header";
import AdditionalFeatures from "../AdditionalFeatures";
import "./styles.css";

function MainPage() {
  const initialSelectedGroup = getSelectedGroup();
  const initialSelectedTicket = getSelectedTicket();
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [isTopicPanelOpen, setIsTopicPanelOpen] = useState(Boolean(initialSelectedGroup));
  const [isTicketPanelOpen, setIsTicketPanelOpen] = useState(Boolean(initialSelectedTicket));
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [isMarathonOpen, setIsMarathonOpen] = useState(false);
  const [questions, setQuestions] = useState<TQuestions[]>([]);
  const [isTrainingModeOpen, setIsTrainingModeOpen] = useState(false);
  const [incorrectAnswers, setIncorrectAnswers] = useState<TSavedAnswers>(
    getSavedIncorrectAnswers() ?? {},
  );

  useEffect(() => {
    const savedIncorrectAnswers = getSavedIncorrectAnswers();
    if (!isNullable(savedIncorrectAnswers)) {
      setIncorrectAnswers(savedIncorrectAnswers);
    }
  }, []);

  useEffect(() => {
    saveIncorrectAnswers(incorrectAnswers);
  }, [incorrectAnswers]);

  const handleSelectTopic = useCallback((topicId: number) => {
    setSelectedTopic(topicId);
    setSelectedTicket(null);
    setIsMarathonOpen(false);
    setIsTopicPanelOpen(false);
    setIsTicketPanelOpen(false);
    const topic = TOPICS_MAP.get(topicId);
    if (topic) {
      setQuestions(topic.questions);
    }
  }, []);

  const handleSelectTicket = useCallback((ticketNumber: number) => {
    setSelectedTicket(ticketNumber);
    setSelectedTopic(null);
    setIsMarathonOpen(false);
    setIsTrainingModeOpen(false);
    setIsTopicPanelOpen(false);
    setIsTicketPanelOpen(false);
  }, []);

  const handleOpenMarathon = useCallback(() => {
    setIsMarathonOpen(true);
    setSelectedTopic(null);
    setSelectedTicket(null);
    setIsTrainingModeOpen(false);
    setIsTopicPanelOpen(false);
    setIsTicketPanelOpen(false);
  }, []);

  const handleResetTopic = useCallback(() => {
    setSelectedTopic(null);
    setIsTrainingModeOpen(false);
    setIsTopicPanelOpen(true);
  }, []);

  const handleResetTicket = useCallback(() => {
    setSelectedTicket(null);
    setIsTicketPanelOpen(true);
  }, []);

  const handleResetMarathon = useCallback(() => {
    setIsMarathonOpen(false);
  }, []);

  const handleOpenTrainingMode = useCallback(() => {
    setIsTrainingModeOpen(true);
  }, []);

  const handleSaveIncorrectAnswer = useCallback((topicId: number, questionIndex: number) => {
    setIncorrectAnswers((prevIncorrectAnswers) => {
      const topicIncorrectAnswers = prevIncorrectAnswers[topicId] || [];
      if (topicIncorrectAnswers.includes(questionIndex)) {
        return prevIncorrectAnswers;
      }
      return {
        ...prevIncorrectAnswers,
        [topicId]: [...topicIncorrectAnswers, questionIndex],
      };
    });
  }, []);

  const handleToggleTopicPanel = useCallback(() => {
    setIsTopicPanelOpen((prev) => !prev);
  }, []);

  const handleToggleTicketPanel = useCallback(() => {
    setIsTicketPanelOpen((prev) => !prev);
  }, []);

  const handleClearErrors = useCallback(() => {
    clearSavedIncorrectAnswers();
    setIncorrectAnswers({});
  }, []);

  const showSelectors = !selectedTopic
    && !isTrainingModeOpen
    && selectedTicket === null
    && !isMarathonOpen;
  const showTopic = selectedTopic !== null;
  const showTicketExam = selectedTicket !== null;

  return (
    <>
      {showSelectors && (
        <Header />
      )}
      <div className="main-page-container">
        {showSelectors && (
          <>
            <TopicSelector
              isTopicPanelOpen={isTopicPanelOpen}
              onSelectTopic={handleSelectTopic}
              onTogglePanel={handleToggleTopicPanel}
            />
            <TicketSelector
              isOpen={isTicketPanelOpen}
              onToggle={handleToggleTicketPanel}
              onSelectTicket={handleSelectTicket}
            />
            <button
              type="button"
              onClick={handleOpenMarathon}
              style={{
                backgroundColor: "rgb(0, 128, 128)",
                color: "white",
              }}
            >
              🏃 Марафон — все вопросы
            </button>
          </>
        )}
        {!showTopic && !showTicketExam && !isMarathonOpen && (
          <TroubleshootingMode
            isTrainingModeOpen={isTrainingModeOpen}
            onResetTopic={handleResetTopic}
            onOpenTrainingMode={handleOpenTrainingMode}
          />
        )}
        {showSelectors && (
          <AdditionalFeatures onClearErrors={handleClearErrors} />
        )}
        {showTopic && (
          <TrainingMode
            onResetTopic={handleResetTopic}
            questions={questions}
            topicId={selectedTopic}
            onSaveIncorrectAnswer={handleSaveIncorrectAnswer}
          />
        )}
        {showTicketExam && (
          <TicketExamMode
            ticketNumber={selectedTicket}
            onReset={handleResetTicket}
            onSaveIncorrectAnswer={handleSaveIncorrectAnswer}
          />
        )}
        {isMarathonOpen && (
          <MarathonMode
            onReset={handleResetMarathon}
            onSaveIncorrectAnswer={handleSaveIncorrectAnswer}
          />
        )}
      </div>
    </>
  );
}

export default MainPage;
