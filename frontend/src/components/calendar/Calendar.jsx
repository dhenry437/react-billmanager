import { Fragment, useCallback, useContext, useEffect, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/20/solid";
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  getDate,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { Link } from "react-router-dom";
import { getCalendarEvents } from "../../data/repository";
import CalendarEvents from "./CalendarEvents";
import TargetSavings from "./TargetSavings";
import MobileCalendarEvents from "./MobileCalendarEvents";
import AuthContext from "../../hooks/AuthContext";

export default function Calendar() {
  const { user } = useContext(AuthContext);
  const weekStartsOn = user?.preferences?.weekStartsOn ?? 1;

  const today = format(new Date(), "yyyy-MM-dd", new Date());
  const [selectedDate, setSelectedDate] = useState(today);
  const [events, setEvents] = useState([]);
  const [dailyTargetSavings, setDailyTargetSavings] = useState([]);

  const weekdays =
    weekStartsOn === 1
      ? ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
      : ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  const firstDayOfMonth = startOfMonth(selectedDate);
  const monthViewDates = eachDayOfInterval({
    start: startOfWeek(firstDayOfMonth, { weekStartsOn }),
    end: endOfWeek(endOfMonth(firstDayOfMonth), { weekStartsOn }),
  }).map((x) => format(x, "yyyy-MM-dd"));
  // Map calendar events to dates
  const calendarDates = monthViewDates.map((x) => ({
    date: x,
    events: null,
  }));

  const getEventColour = (type) => {
    return type === "deposit" ? "blue" : type === "bill" ? "red" : "green";
  };

  // Should only fire when month view changes
  const fetchEvents = useCallback(async (yearMonth) => {
    const response = await getCalendarEvents(yearMonth);

    if (response.status === 200) {
      const { monthViewEvents, dailyTargetSavings } = response.data;

      if (dailyTargetSavings) {
        setDailyTargetSavings(dailyTargetSavings);
      }

      if (monthViewEvents) {
        setEvents(monthViewEvents);
      }
    }
  }, []);

  const yearMonth = format(selectedDate, "yyyy-MM");
  useEffect(() => {
    fetchEvents(yearMonth);
  }, [fetchEvents, yearMonth, weekStartsOn]);

  const classNames = (...classes) => {
    return classes.filter(Boolean).join(" ");
  };

  const handleClickCell = (date) => {
    setSelectedDate(date);
  };

  const handleClickNextMonth = () => {
    setSelectedDate(format(addMonths(selectedDate, 1), "yyyy-MM-dd"));
  };

  const handleClickPreviousMonth = () => {
    setSelectedDate(format(addMonths(selectedDate, -1), "yyyy-MM-dd"));
  };

  const handleClickToday = () => {
    setSelectedDate(today);
  };

  return (
    <div className="bg-gray-50 border border-gray-300 rounded-md overflow-hidden dark:bg-gray-900 dark:border-white/10">
      <div className="lg:flex lg:h-full lg:flex-col">
        <header className="flex items-center justify-between border-b border-gray-300 px-6 py-4 dark:border-white/10 dark:bg-gray-800/40 lg:flex-none">
          <h1 className="text-base font-semibold leading-6 text-gray-900 dark:text-white">
            <time dateTime={format(selectedDate, "yyyy-MM")}>
              {format(selectedDate, "MMMM yyyy")}
            </time>
          </h1>
          <div className="flex items-center">
            <div className="relative flex items-center rounded-md md:mr-6 bg-white shadow-sm dark:bg-white/5 md:items-stretch">
              <div
                className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-gray-300 dark:ring-white/10"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={handleClickPreviousMonth}
                className="flex items-center justify-center rounded-l-md py-2 pl-3 pr-4 text-gray-400 hover:text-gray-500 dark:text-gray-400 dark:hover:text-white md:w-9 md:px-2 md:hover:bg-gray-50 dark:md:hover:bg-white/5"
              >
                <span className="sr-only">Previous month</span>
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleClickToday}
                className="hidden px-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5 md:block"
              >
                Today
              </button>
              <span className="relative -mx-px h-5 w-px bg-gray-300 dark:bg-white/10 md:hidden" />
              <button
                type="button"
                onClick={handleClickNextMonth}
                className="flex items-center justify-center rounded-r-md py-2 pl-4 pr-3 text-gray-400 hover:text-gray-500 dark:text-gray-400 dark:hover:text-white md:w-9 md:px-2 md:hover:bg-gray-50 dark:md:hover:bg-white/5"
              >
                <span className="sr-only">Next month</span>
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="hidden md:flex md:items-center">
              {/* Vertical divider */}
              <div className="h-6 w-px bg-gray-300 dark:bg-white/10" />
              <Link
                to="/bills/add"
                className="ml-6 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
              >
                Add bill
              </Link>
              <Link
                to="/paydays/add"
                className="ml-4 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
              >
                Add payday
              </Link>
            </div>
            <Menu as="div" className="relative ml-6 md:hidden">
              {/* Vertical divider */}
              <MenuButton className="-mx-2 flex items-center rounded-full border border-transparent p-2 text-gray-400 hover:text-gray-500 dark:text-gray-400 dark:hover:text-white">
                <span className="sr-only">Open menu</span>
                <EllipsisHorizontalIcon
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </MenuButton>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <MenuItems className="absolute right-0 z-10 mt-3 w-36 origin-top-right divide-y divide-gray-100 overflow-hidden rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:divide-white/10 dark:bg-gray-800 dark:ring-white/10">
                  <div className="py-1">
                    <MenuItem>
                      {({ focus }) => (
                        <Link
                          to="/bills/add"
                          className={classNames(
                            focus
                              ? "bg-gray-100 text-gray-900 dark:bg-white/5 dark:text-white"
                              : "text-gray-700 dark:text-gray-200",
                            "block px-4 py-2 text-sm",
                          )}
                        >
                          Add bill
                        </Link>
                      )}
                    </MenuItem>
                    <MenuItem>
                      {({ focus }) => (
                        <Link
                          to="/paydays/add"
                          className={classNames(
                            focus
                              ? "bg-gray-100 text-gray-900 dark:bg-white/5 dark:text-white"
                              : "text-gray-700 dark:text-gray-200",
                            "block px-4 py-2 text-sm",
                          )}
                        >
                          Add payday
                        </Link>
                      )}
                    </MenuItem>
                  </div>
                  <div className="py-1">
                    <MenuItem>
                      {({ focus }) => (
                        <button
                          onClick={handleClickToday}
                          className={classNames(
                            focus
                              ? "bg-gray-100 text-gray-900 dark:bg-white/5 dark:text-white"
                              : "text-gray-700 dark:text-gray-200",
                            "block w-full px-4 py-2 text-left text-sm",
                          )}
                        >
                          Go to today
                        </button>
                      )}
                    </MenuItem>
                  </div>
                </MenuItems>
              </Transition>
            </Menu>
          </div>
        </header>
        <div className="border-b border-gray-300 dark:border-white/10 lg:border-b-0 lg:flex lg:flex-auto lg:flex-col">
          <div className="grid grid-cols-7 gap-px border-b border-gray-300 bg-gray-200 text-center text-xs font-semibold leading-6 text-gray-700 dark:border-white/10 dark:bg-gray-700/60 dark:text-gray-300 lg:flex-none">
            {weekdays.map((weekday) => (
              <div key={weekday} className="bg-white py-2 dark:bg-gray-900">
                {/* First letter only */}
                {weekday.charAt(0).toUpperCase()}
                <span className="sr-only sm:not-sr-only">
                  {/* The rest */}
                  {weekday.substring(1)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex bg-gray-200 text-xs leading-6 text-gray-700 dark:bg-gray-700/60 dark:text-gray-300 lg:flex-auto">
            <div className="w-full grid grid-cols-7 auto-rows-fr gap-px">
              {calendarDates.map((calendarDate) => {
                const { date } = calendarDate;
                const isCurrentMonth = isSameMonth(date, selectedDate);
                const isSelectedDate = isSameDay(date, selectedDate);
                const isCurrentDate = isToday(date);

                return (
                  <div
                    key={format(date, "yyyy-MM-dd")}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleClickCell(date)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleClickCell(date);
                      }
                    }}
                    className={`${
                      isCurrentMonth
                        ? "bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100"
                        : "bg-gray-50 text-gray-500 dark:bg-gray-950/80 dark:text-gray-500"
                    } flex flex-col px-3 py-2 h-14 hover:bg-gray-100 dark:hover:bg-gray-800 focus:z-10 w-full lg:h-[136px] overflow-hidden cursor-pointer text-left focus:outline-none`}
                  >
                    <div className="flex items-center justify-between">
                      <time
                        className={`flex h-6 w-6 items-center justify-center rounded-full proportional-nums leading-none ${
                          isSelectedDate
                            ? isCurrentDate
                              ? "bg-indigo-600 font-semibold text-white dark:bg-indigo-500"
                              : "bg-gray-900 font-semibold text-white dark:bg-white dark:text-gray-900"
                            : isCurrentDate
                              ? "font-semibold text-indigo-600 dark:text-indigo-400"
                              : ""
                        } ml-auto -mr-1.5 -mt-0.5 lg:m-0`}
                        dateTime={format(date, "yyyy-MM-dd")}
                      >
                        {getDate(date)}
                      </time>
                      {dailyTargetSavings.find((x) => x.date === date) && (
                        <div className="hidden lg:block">
                          <TargetSavings
                            date={date}
                            targetSavings={
                              dailyTargetSavings.find((x) => x.date === date)
                                .targetSavings
                            }
                          />
                        </div>
                      )}
                    </div>
                    {events.filter((x) => x.date === date).length > 0 && (
                      <CalendarEvents
                        key={date}
                        date={date}
                        events={events.filter((x) => x.date === date)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <MobileCalendarEvents
          date={selectedDate}
          events={events.filter((x) => x.date === selectedDate)}
          getEventColour={getEventColour}
          targetSavings={
            dailyTargetSavings.find((x) => x.date === selectedDate)
              ?.targetSavings
          }
        />
      </div>
    </div>
  );
}
