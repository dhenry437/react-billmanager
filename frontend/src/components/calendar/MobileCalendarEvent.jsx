import { useContext } from "react";
import PropTypes from "prop-types";
import { formatCurrency, titleCase } from "../../util";
import { Link } from "react-router-dom";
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

export default function MobileCalendarEvent(props) {
  const { privacyMode } = useContext(AuthContext);
  const { id, type, name, description, amount } = props;
  const styles = EVENT_STYLES[type] || EVENT_STYLES.bill;

  return (
    <li className="group flex p-4 pr-6">
      <div className="flex-auto">
        <span
          className={`inline-flex items-center justify-between gap-x-1.5 rounded-md px-2 py-1 text-xs font-normal ${styles.badge}`}
        >
          <div className="inline-flex items-center gap-x-1.5">
            <svg
              className={`h-1.5 w-1.5 ${styles.dot}`}
              viewBox="0 0 6 6"
              aria-hidden="true"
            >
              <circle cx={3} cy={3} r={3} />
            </svg>
            <span>{titleCase(type)}</span>
          </div>
        </span>
        <p className="mt-2 font-semibold text-gray-900 dark:text-white">
          {name}
        </p>
        <p className="text-gray-800 dark:text-gray-300">{description}</p>
        {!(privacyMode && type === "payday") && (
          <p className="mt-2 text-gray-700 dark:text-gray-400">
            {formatCurrency(amount)}
          </p>
        )}
      </div>
      <Link
        to={`/${type}s/${id}`}
        className="ml-6 flex-none self-center rounded-md bg-white px-3 py-2 font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-white/10 dark:text-white dark:ring-white/10 dark:hover:bg-white/15"
      >
        Edit<span className="sr-only">, {name}</span>
      </Link>
    </li>
  );
}

MobileCalendarEvent.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  type: PropTypes.string.isRequired,
  getEventColour: PropTypes.func.isRequired,
};
