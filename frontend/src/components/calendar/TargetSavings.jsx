import { useState } from "react";
import PropTypes from "prop-types";
import BreakdownModal from "./BreakdownModal";
import { formatCurrency } from "../../util";

export default function TargetSavings(props) {
  const { targetSavings, date } = props;
  const { amount, breakdown } = targetSavings;

  const [breakdownModalOpen, setBreakdownModalOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setBreakdownModalOpen(true);
        }}
        className="inline-flex items-center rounded-md bg-gray-50 hover:bg-gray-200 px-1.5 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 cursor-pointer transition-colors dark:bg-gray-400/10 dark:text-gray-300 dark:ring-gray-400/20 dark:hover:bg-gray-400/20"
      >
        {formatCurrency(amount)}
      </button>

      <BreakdownModal
        breakdownModalOpen={breakdownModalOpen}
        setBreakdownModalOpen={setBreakdownModalOpen}
        breakdown={breakdown}
        targetSavings={targetSavings}
        date={date}
      />
    </>
  );
}

TargetSavings.propTypes = {
  targetSavings: PropTypes.object.isRequired,
  date: PropTypes.string,
};
