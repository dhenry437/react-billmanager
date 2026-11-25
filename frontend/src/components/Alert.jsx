import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

// ? {
// ?   type: success|info|warning|danger
// ?   heading: String|null
// ?   message: String|null
// ?   list: [String]|null
// ?   buttons: [{
// ?     text: String
// ?     href: String
// ?   }]|null
// ? }

const ALERT_STYLES = {
  success: {
    container:
      "bg-green-50 dark:bg-green-500/10 dark:ring-1 dark:ring-inset dark:ring-green-500/20",
    heading: "text-green-800 dark:text-green-300",
    body: "text-green-700 dark:text-green-200/90",
    button:
      "bg-green-50 text-green-800 hover:bg-green-100 focus:ring-green-600 focus:ring-offset-green-50 dark:bg-green-500/10 dark:text-green-300 dark:hover:bg-green-500/20 dark:focus:ring-green-500 dark:focus:ring-offset-gray-900",
  },
  info: {
    container:
      "bg-blue-50 dark:bg-blue-400/10 dark:ring-1 dark:ring-inset dark:ring-blue-400/20",
    heading: "text-blue-800 dark:text-blue-300",
    body: "text-blue-700 dark:text-blue-200/90",
    button:
      "bg-blue-50 text-blue-800 hover:bg-blue-100 focus:ring-blue-600 focus:ring-offset-blue-50 dark:bg-blue-400/10 dark:text-blue-300 dark:hover:bg-blue-400/20 dark:focus:ring-blue-400 dark:focus:ring-offset-gray-900",
  },
  warning: {
    container:
      "bg-yellow-50 dark:bg-yellow-400/10 dark:ring-1 dark:ring-inset dark:ring-yellow-400/20",
    heading: "text-yellow-800 dark:text-yellow-300",
    body: "text-yellow-700 dark:text-yellow-200/90",
    button:
      "bg-yellow-50 text-yellow-800 hover:bg-yellow-100 focus:ring-yellow-600 focus:ring-offset-yellow-50 dark:bg-yellow-400/10 dark:text-yellow-300 dark:hover:bg-yellow-400/20 dark:focus:ring-yellow-400 dark:focus:ring-offset-gray-900",
  },
  danger: {
    container:
      "bg-red-50 dark:bg-red-400/10 dark:ring-1 dark:ring-inset dark:ring-red-400/20",
    heading: "text-red-800 dark:text-red-300",
    body: "text-red-700 dark:text-red-200/90",
    button:
      "bg-red-50 text-red-800 hover:bg-red-100 focus:ring-red-600 focus:ring-offset-red-50 dark:bg-red-400/10 dark:text-red-300 dark:hover:bg-red-400/20 dark:focus:ring-red-400 dark:focus:ring-offset-gray-900",
  },
};

export default function Alert(props) {
  const { className, type, heading, message, list, buttons } = props;
  const styles = ALERT_STYLES[type] || ALERT_STYLES.info;

  const renderIcon = (type) => {
    switch (type) {
      case "success":
        return (
          <CheckCircleIcon
            className="h-5 w-5 text-green-400"
            aria-hidden="true"
          />
        );
      case "info":
        return (
          <InformationCircleIcon
            className="h-5 w-5 text-blue-400"
            aria-hidden="true"
          />
        );
      case "warning":
        return (
          <ExclamationTriangleIcon
            className="h-5 w-5 text-yellow-400"
            aria-hidden="true"
          />
        );
      case "danger":
        return (
          <XCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
        );
    }
  };

  return (
    <div className={`rounded-md p-4 ${styles.container} ${className || ""}`}>
      <div className="flex">
        <div className="flex-shrink-0">{renderIcon(type)}</div>
        <div className="ml-3">
          {heading && (
            <h3 className={`text-sm font-medium ${styles.heading}`}>
              {heading}
            </h3>
          )}
          {(message || list) && (
            <div className={`${heading ? "mt-2" : ""} text-sm ${styles.body}`}>
              {message && <p className={`${list ? "mb-2" : ""}`}>{message}</p>}
              {list && (
                <ul role="list" className="list-disc space-y-1 pl-5">
                  {list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {buttons && (
            <div className={`space-x-2 ${list ? "mt-2" : "mt-4"}`}>
              {buttons.map((button, i) => (
                <Link
                  key={i}
                  to={button.href}
                  className={`rounded-md px-2 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 ${styles.button}`}
                >
                  {button.text}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
Alert.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string.isRequired,
  heading: PropTypes.string,
  message: PropTypes.string,
  list: PropTypes.array,
  buttons: PropTypes.array,
};
