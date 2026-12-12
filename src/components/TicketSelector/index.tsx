import { useCallback, useMemo } from "react";
import { TICKETS } from "../../constants/tickets";
import "./styles.css";

type TProps = {
  isOpen: boolean;
  onToggle: () => void;
  onSelectTicket: (ticketNumber: number) => void;
};

function TicketSelector({ isOpen, onToggle, onSelectTicket }: Readonly<TProps>) {
  const ticketNumbers = useMemo(
    () => TICKETS.map((ticket) => ticket.number),
    [],
  );

  const handleRandomExam = useCallback(() => {
    if (ticketNumbers.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * ticketNumbers.length);
    onSelectTicket(ticketNumbers[randomIndex]);
  }, [onSelectTicket, ticketNumbers]);

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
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
            {ticketNumbers.map((number) => (
              <li key={number} className="ticket-grid-item">
                <button
                  type="button"
                  className="ticket-tile"
                  onClick={() => onSelectTicket(number)}
                >
                  {number}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default TicketSelector;
