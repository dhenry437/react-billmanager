import PropTypes from "prop-types";
import MobileCalendarEvent from "./MobileCalendarEvent";
import MobileCalendarDeposit from "./MobileCalendarDeposit";
import MobileCalendarTargetSavings from "./MobileCalendarTargetSavings";

export default function MobileCalendarEvents(props) {
  const { events, getEventColour, targetSavings, date } = props;
  const sortedEvents = [...events].sort(
    (a, b) => (a.type === "payday" ? 0 : 1) - (b.type === "payday" ? 0 : 1)
  );
  return (
    <div className="px-4 py-10 sm:px-6 lg:hidden">
      <ol className="divide-y divide-gray-100 overflow-hidden rounded-lg bg-white text-sm shadow ring-1 ring-black ring-opacity-5 dark:divide-white/10 dark:bg-gray-800/60 dark:ring-white/10">
        <MobileCalendarTargetSavings
          date={date}
          targetSavings={targetSavings}
        />

        {sortedEvents.map(event => {
          const { id, type, name, description, amount } = event;

          return (
            <MobileCalendarEvent
              key={id}
              id={id}
              name={name}
              description={description}
              amount={amount}
              type={type}
              getEventColour={getEventColour}
            />
          );
        })}

        {events.length > 0 ? (
          events
            .filter(x => x.deposit)
            .map((event, i) => {
              const { deposit } = event;

              return (
                <MobileCalendarDeposit
                  key={i}
                  date={event.date || date}
                  deposit={deposit}
                />
              );
            })
        ) : (
          <div className="flex justify-center p-5">
            <p className="font-medium text-gray-500 dark:text-gray-400">
              Nothing on for the day
            </p>
          </div>
        )}
      </ol>
    </div>
  );
}

MobileCalendarEvents.propTypes = {
  events: PropTypes.array.isRequired,
  getEventColour: PropTypes.func.isRequired,
  targetSavings: PropTypes.object,
  date: PropTypes.string,
};
