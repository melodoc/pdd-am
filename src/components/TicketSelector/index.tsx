import { useCallback, useMemo, useState } from "react";
import { TICKETS } from "../../constants/tickets";
import {
  getCompletedTickets,
  getSelectedTicket,
  saveSelectedTicket,
} from "../../utils/local-storage-helper";
import "./styles.css";

type TProps = {
  isOpen: boolean;
  onToggle: () => void;
  onSelectTicket: (ticketNumber: number) => void;
};

function TicketSelector({ isOpen, onToggle, onSelectTicket }: Readonly<TProps>) {
  const [lastSelectedTicket, setLastSelectedTicket] = useState<number | null>(
    getSelectedTicket(),
  );
  const [completedTickets, setCompletedTickets] = useState<number[]>(
    () => getCompletedTickets(),
  );

  const completedTicketsSet = useMemo(
    () => new Set(completedTickets),
    [completedTickets],
  );

  const ticketNumbers = useMemo(
    () => TICKETS.map((ticket) => ticket.number),
    [],
  );

  const handleSelectTicket = useCallback((ticketNumber: number) => {
    setLastSelectedTicket(ticketNumber);
    saveSelectedTicket(ticketNumber);
    onSelectTicket(ticketNumber);
  }, [onSelectTicket]);

  const handleRandomExam = useCallback(() => {
    if (ticketNumbers.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * ticketNumbers.length);
    handleSelectTicket(ticketNumbers[randomIndex]);
  }, [handleSelectTicket, ticketNumbers]);

  const handleToggle = useCallback(() => {
    setCompletedTickets(getCompletedTickets());
    onToggle();
  }, [onToggle]);

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        style={{
          backgroundColor: "rgb(4 82 158)",
          color: "white",
        }}
      >
        {`${isOpen ? "🔼" : "🎫"} Экзамен по билетам`}
      </button>
      {isOpen && (
        <div className="ticket-selector-panel">
          <div className="ticket-category-card">
            <span className="ticket-category-label">AB</span>
            <button
              type="button"
              className="ticket-category-exam-button"
              onClick={handleRandomExam}
            >
              Сдать экзамен
            </button>
          </div>
          <ul className="ticket-grid">
            {ticketNumbers.map((number) => {
              const isSelected = lastSelectedTicket === number;
              const isCompleted = completedTicketsSet.has(number);

              return (
                <li key={number} className="ticket-grid-item">
                  <button
                    type="button"
                    className={`ticket-tile${isSelected ? " ticket-tile--selected" : ""}`}
                    onClick={() => handleSelectTicket(number)}
                  >
                    {isCompleted && (
                      <span className="ticket-tile-checkmark" aria-hidden="true">
                        ✅
                      </span>
                    )}
                    <span>{number}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

export default TicketSelector;
