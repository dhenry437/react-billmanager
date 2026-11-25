import { Link } from "react-router-dom";
import { formatCurrency, scrollToTop, sentenceCase, titleCase } from "../util";
import Spinner from "./Spinner";
import { useCallback, useContext, useEffect, useState } from "react";
import { deleteEventById, getEventsCurrentUser } from "../data/repository";
import Alert from "./Alert";
import AuthContext from "../hooks/AuthContext";

export default function EventList() {
  const { privacyMode } = useContext(AuthContext);
  const [tableData, setTableData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const eventType = window.location.pathname.split("/")[1].slice(0, -1);
  const hideAmount = privacyMode && eventType === "payday";

  const fetchEventsCallback = useCallback(async () => {
    const response = await getEventsCurrentUser(eventType);

    if (response.status === 200) {
      setTableData(response.data.events);
    }

    setLoading(false);
  }, [eventType]);

  useEffect(() => {
    setLoading(true);
    setTableData(null);
    fetchEventsCallback();
  }, [fetchEventsCallback]);

  const handleClickDelete = async (id, name) => {
    if (window.confirm(`Confirm delete ${eventType} "${name}"`)) {
      setAlert(null);

      const response = await deleteEventById(id);

      if (response.status === 200) {
        setAlert(response.data.alert);

        if (response.data.alert) {
          // Scroll to top to show alert
          scrollToTop();
        }

        setLoading(true);
        setTableData(null);
        fetchEventsCallback();
      } else {
        setAlert(response.data.alert);

        if (response.data.alert) {
          // Scroll to top to show alert
          scrollToTop();
        }
      }
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-base font-semibold leading-6 text-gray-900 dark:text-white">
            {titleCase(eventType)}s
          </h1>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-400">
            View and manage all {eventType}s
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <Link
            to={`/${eventType}s/add`}
            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500">
            Add {eventType}
          </Link>
        </div>
      </div>
      {alert && (
        <Alert
          className="mx-6 mt-6"
          type={alert.type}
          heading={alert.heading}
          message={alert.message}
          list={alert.list}
          buttons={alert.buttons}
        />
      )}
      {loading ? (
        <div className="flex justify-center mt-6 text-indigo-600 dark:text-indigo-400">
          <div>
            <Spinner size={5} />
          </div>
        </div>
      ) : tableData?.length > 0 ? (
        <div className="-mx-4 mt-8 sm:-mx-0">
          <table className="min-w-full divide-y divide-gray-300 dark:divide-white/15">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-0">
                  Name
                </th>
                <th
                  scope="col"
                  className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white lg:table-cell">
                  Description
                </th>
                {!hideAmount && (
                  <th
                    scope="col"
                    className="hidden px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white sm:table-cell">
                    Amount
                  </th>
                )}
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Recurring
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white dark:divide-white/10 dark:bg-transparent">
              {tableData?.map(row => (
                <tr key={row.id}>
                  <td className="w-full max-w-0 py-4 pl-4 pr-3 text-sm font-medium text-gray-900 dark:text-white sm:w-auto sm:max-w-xs sm:pl-0">
                    <div
                      className="truncate font-medium text-gray-900 dark:text-white max-w-[200px] sm:max-w-xs md:max-w-sm"
                      title={row.name}>
                      {row.name}
                    </div>
                    <dl className="font-normal lg:hidden">
                      <dt className="sr-only">Description</dt>
                      <dd
                        className="mt-1 truncate text-gray-700 dark:text-gray-300"
                        title={row.description}>
                        {row.description}
                      </dd>
                      {!hideAmount && (
                        <>
                          <dt className="sr-only sm:hidden">Amount</dt>
                          <dd className="mt-1 truncate text-gray-500 dark:text-gray-400 sm:hidden">
                            {formatCurrency(row.amount)}
                          </dd>
                        </>
                      )}
                    </dl>
                  </td>
                  <td
                    className="hidden px-3 py-4 text-sm text-gray-500 dark:text-gray-400 lg:table-cell max-w-xs truncate"
                    title={row.description}>
                    {row.description}
                  </td>
                  {!hideAmount && (
                    <td className="hidden px-3 py-4 text-sm text-gray-500 dark:text-gray-400 sm:table-cell">
                      {formatCurrency(row.amount)}
                    </td>
                  )}
                  <td className="px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {sentenceCase(row.recurring)}
                  </td>
                  <td className="flex flex-col py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                    <Link
                      to={`/${eventType}s/${row.id}`}
                      className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                      Edit<span className="sr-only">, {row.name}</span>
                    </Link>
                    <button
                      onClick={() => handleClickDelete(row.id, row.name)}
                      className="text-right text-red-700 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                      Delete<span className="sr-only">, {row.name}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-6 px-6">
          <Alert
            type="info"
            heading="It's rather empty here..."
            message={`Add some ${eventType}s to get started`}
          />
        </div>
      )}
    </div>
  );
}

// EventList.propTypes = {
//   title: PropTypes.string.isRequired,
//   subtitle: PropTypes.string.isRequired,
//   tableData: PropTypes.array,
//   button: PropTypes.object.isRequired,
//   loading: PropTypes.bool.isRequired,
// };
