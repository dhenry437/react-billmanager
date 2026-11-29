import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import BreakdownModal from "./BreakdownModal";
import { useContext, useState } from "react";
import { formatCurrency } from "../../util";
import AuthContext from "../../hooks/AuthContext";

const EVENT_STYLES = {
  deposit: {
    badge:
      "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-1 dark:ring-inset dark:ring-blue-400/30 dark:hover:bg-blue-400/20",
    dot: "fill-blue-500 dark:fill-blue-400",
  },
  bill: {
    badge:
      "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-400/10 dark:text-red-400 dark:ring-1 dark:ring-inset dark:ring-red-400/20 dark:hover:bg-red-400/20",
    dot: "fill-red-500 dark:fill-red-400",
  },
  payday: {
    badge:
      "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-500/10 dark:text-green-400 dark:ring-1 dark:ring-inset dark:ring-green-500/20 dark:hover:bg-green-500/20",
    dot: "fill-green-500 dark:fill-green-400",
  },
};

export default function CalendarEvent(props) {
  const { privacyMode } = useContext(AuthContext);
  const [breakdownModalOpen, setBreakdownModalOpen] = useState(false);

  const { id, name, amount, type, breakdown, date } = props;
  const styles = EVENT_STYLES[type] || EVENT_STYLES.deposit;

  const calendarEventContent = (
    <div
      className={`flex w-full items-center rounded-md px-2 py-1 text-xs font-normal transition-colors ${styles.badge}`}>
      <svg
        className={`h-1.5 w-1.5 flex-shrink-0 ${styles.dot}`}
        viewBox="0 0 6 6"
        aria-hidden="true">
        <circle cx={3} cy={3} r={3} />
      </svg>
      <div className="ml-1.5 w-0 flex-grow truncate text-left">
        <span className="truncate">{name}</span>
      </div>
      {!(privacyMode && type === "payday") && (
        <div className="ml-2 flex-shrink-0">{formatCurrency(amount)}</div>
      )}
    </div>
  );

  return (
    <div className="flex group mb-1">
      {type === "deposit" ? (
        <>
          <button
            type="button"
            className="flex-grow text-left cursor-pointer"
            onClick={event => {
              event.stopPropagation();
              setBreakdownModalOpen(true);
            }}>
            {calendarEventContent}
          </button>

          <BreakdownModal
            breakdownModalOpen={breakdownModalOpen}
            setBreakdownModalOpen={setBreakdownModalOpen}
            breakdown={breakdown}
            date={date}
          />
        </>
      ) : (
        <Link to={`/${type}s/${id}`} className="flex-grow">
          {calendarEventContent}
        </Link>
      )}
    </div>
  );
}

CalendarEvent.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  type: PropTypes.string.isRequired,
  breakdown: PropTypes.array,
  date: PropTypes.string,
};
