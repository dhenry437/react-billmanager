import { useState } from "react";
import PropTypes from "prop-types";
import BreakdownModal from "./BreakdownModal";
import { formatCurrency } from "../../util";

export default function MobileCalendarDeposit(props) {
  const { deposit, date } = props;
  const { amount, breakdown } = deposit;

  const [breakdownModalOpen, setBreakdownModalOpen] = useState(false);

  return (
    <li
      key="deposit"
      className="group flex items-center p-4 pr-6 focus-within:bg-blue-200 hover:bg-blue-200 bg-blue-100 text-blue-800 font-medium dark:bg-blue-400/10 dark:text-blue-300 dark:hover:bg-blue-400/15 dark:focus-within:bg-blue-400/15">
      <span className="flex-grow">{`You need to deposit ${formatCurrency(
        amount
      )}`}</span>
      <button
        onClick={() => setBreakdownModalOpen(true)}
        className="ml-6 flex-none self-center rounded-md bg-white px-3 py-2 font-semibold text-gray-900 opacity-0 shadow-sm ring-1 ring-inset ring-gray-300 hover:ring-gray-400 focus:opacity-100 group-hover:opacity-100 dark:bg-white/10 dark:text-white dark:ring-white/15 dark:hover:bg-white/20">
        Breakdown<span className="sr-only"></span>
      </button>

      <BreakdownModal
        breakdownModalOpen={breakdownModalOpen}
        setBreakdownModalOpen={setBreakdownModalOpen}
        breakdown={breakdown}
        date={date}
      />
    </li>
  );
}

MobileCalendarDeposit.propTypes = {
  deposit: PropTypes.object.isRequired,
  date: PropTypes.string,
};
