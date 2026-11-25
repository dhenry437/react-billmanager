import { Fragment, useContext, useEffect, useRef } from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import {
  Bars3Icon,
  EyeIcon,
  EyeSlashIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Outlet, Link, useLocation, useMatch } from "react-router-dom";
import mark from "../assets/mark.svg";
import AuthContext from "../hooks/AuthContext";
import Jdenticon from "react-jdenticon";

export default function Navbar() {
  const {
    user,
    signOutUser,
    privacyMode,
    togglePrivacyMode,
    darkMode,
    toggleDarkMode,
  } = useContext(AuthContext);
  const { pathname } = useLocation();
  const mainScrollRef = useRef(null);

  useEffect(() => {
    mainScrollRef.current?.scrollTo(0, 0);
  }, [pathname]);

  const navigation = [
    { name: "Dashboard", href: "/dashboard", current: useMatch("/dashboard") },
    { name: "Bills", href: "/bills", current: useMatch("/bills") },
    { name: "Paydays", href: "/paydays", current: useMatch("/paydays") },
    {
      name: "How it works",
      href: "/how-it-works",
      current: useMatch("/how-it-works"),
    },
  ];
  const userNavigation = [
    { name: "Settings", href: "/settings" },
    { name: "Sign out", action: signOutUser },
  ];

  const classNames = (...classes) => {
    return classes.filter(Boolean).join(" ");
  };

  const navControlClass =
    "relative inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200 dark:focus-visible:ring-indigo-400 dark:focus-visible:ring-offset-gray-900";

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <Disclosure
        as="nav"
        className="shrink-0 border-b border-gray-200 bg-white dark:border-white/10 dark:bg-gray-900">
          {({ open }) => (
            <>
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                  <div className="flex">
                    <div className="flex flex-shrink-0 items-center">
                      <Link to="/">
                        <img
                          style={{ width: 32 }}
                          src={mark}
                          alt="Logo"
                          className="dark:brightness-110"
                        />
                      </Link>
                    </div>
                    <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
                      {navigation.map(item => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className={classNames(
                            item.current
                              ? "border-indigo-500 text-gray-900 dark:border-indigo-400 dark:text-white"
                              : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-gray-200",
                            "inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium"
                          )}
                          aria-current={item.current ? "page" : undefined}>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="hidden sm:ml-6 sm:flex sm:items-center sm:gap-x-3">
                    <button
                      type="button"
                      onClick={toggleDarkMode}
                      title={
                        darkMode ? "Switch to light mode" : "Switch to dark mode"
                      }
                      aria-label={
                        darkMode ? "Switch to light mode" : "Switch to dark mode"
                      }
                      aria-pressed={darkMode}
                      className={navControlClass}>
                      {darkMode ? (
                        <SunIcon className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <MoonIcon className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                    {/* Profile dropdown */}
                    {user ? (
                      <>
                        <button
                          type="button"
                          onClick={togglePrivacyMode}
                          title={
                            privacyMode
                              ? "Privacy mode on (click to show income)"
                              : "Enable privacy mode (hide income)"
                          }
                          aria-label={
                            privacyMode
                              ? "Disable privacy mode"
                              : "Enable privacy mode"
                          }
                          aria-pressed={privacyMode}
                          className={navControlClass}>
                          {privacyMode ? (
                            <EyeSlashIcon
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          ) : (
                            <EyeIcon className="h-5 w-5" aria-hidden="true" />
                          )}
                        </button>
                        <Menu as="div" className="relative flex items-center">
                          {({ open: menuOpen }) => (
                            <>
                              <MenuButton
                                className={classNames(
                                  navControlClass,
                                  menuOpen ? "bg-gray-100 dark:bg-white/10" : ""
                                )}>
                                <span className="sr-only">Open user menu</span>
                                <span className="h-[26px] w-[26px]">
                                  <Jdenticon value={user.email} />
                                </span>
                              </MenuButton>
                              <Transition
                                as={Fragment}
                                enter="transition ease-out duration-200"
                                enterFrom="transform opacity-0 scale-95"
                                enterTo="transform opacity-100 scale-100"
                                leave="transition ease-in duration-75"
                                leaveFrom="transform opacity-100 scale-100"
                                leaveTo="transform opacity-0 scale-95">
                                <MenuItems className="absolute right-0 top-full z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800 dark:ring-white/10">
                                  {userNavigation.map(item => (
                                    <MenuItem key={item.name}>
                                      {({ focus }) => {
                                        return Object.keys(item).find(
                                          x => x === "action"
                                        ) ? (
                                          <button
                                            className={classNames(
                                              focus
                                                ? "bg-gray-100 dark:bg-white/5"
                                                : "",
                                              "w-full text-left block px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                                            )}
                                            onClick={item.action}>
                                            {item.name}
                                          </button>
                                        ) : (
                                          <Link
                                            to={item.href}
                                            className={classNames(
                                              focus
                                                ? "bg-gray-100 dark:bg-white/5"
                                                : "",
                                              "block px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                                            )}>
                                            {item.name}
                                          </Link>
                                        );
                                      }}
                                    </MenuItem>
                                  ))}
                                </MenuItems>
                              </Transition>
                            </>
                          )}
                        </Menu>
                      </>
                    ) : (
                      <Link
                        to="/sign-in"
                        className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white">
                        Sign in&nbsp;<span aria-hidden="true">&rarr;</span>
                      </Link>
                    )}
                  </div>
                  <div className="flex items-center gap-x-2.5 sm:hidden">
                    <button
                      type="button"
                      onClick={toggleDarkMode}
                      title={
                        darkMode ? "Switch to light mode" : "Switch to dark mode"
                      }
                      aria-label={
                        darkMode ? "Switch to light mode" : "Switch to dark mode"
                      }
                      aria-pressed={darkMode}
                      className={navControlClass}>
                      {darkMode ? (
                        <SunIcon className="block h-5 w-5" aria-hidden="true" />
                      ) : (
                        <MoonIcon className="block h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                    {user && (
                      <button
                        type="button"
                        onClick={togglePrivacyMode}
                        title={
                          privacyMode
                            ? "Privacy mode on (click to show income)"
                            : "Enable privacy mode (hide income)"
                        }
                        aria-label={
                          privacyMode
                            ? "Disable privacy mode"
                            : "Enable privacy mode"
                        }
                        aria-pressed={privacyMode}
                        className={navControlClass}>
                        {privacyMode ? (
                          <EyeSlashIcon
                            className="block h-5 w-5"
                            aria-hidden="true"
                          />
                        ) : (
                          <EyeIcon className="block h-5 w-5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                    {/* Mobile menu button */}
                    <DisclosureButton className={navControlClass}>
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XMarkIcon
                          className="block h-5 w-5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Bars3Icon
                          className="block h-5 w-5"
                          aria-hidden="true"
                        />
                      )}
                    </DisclosureButton>
                  </div>
                </div>
              </div>

              <DisclosurePanel className="sm:hidden">
                <div className="space-y-1 pb-3 pt-2">
                  {navigation.map(item => (
                    <DisclosureButton
                      key={item.name}
                      as={Link}
                      to={item.href}
                      className={classNames(
                        item.current
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/10 dark:text-indigo-300"
                          : "border-transparent text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 dark:text-gray-400 dark:hover:border-white/20 dark:hover:bg-white/5 dark:hover:text-gray-200",
                        "block border-l-4 py-2 pl-3 pr-4 text-base font-medium"
                      )}
                      aria-current={item.current ? "page" : undefined}>
                      {item.name}
                    </DisclosureButton>
                  ))}
                </div>
                <div className="border-t border-gray-200 pb-3 pt-4 dark:border-white/10">
                  {user ? (
                    <>
                      <div className="flex items-center px-4">
                        <div className="flex-shrink-0">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 dark:bg-white/5">
                            <span className="h-[26px] w-[26px]">
                              <Jdenticon value={user.email} />
                            </span>
                          </div>
                        </div>
                        <div className="ml-3">
                          <div className="text-base font-medium text-gray-800 dark:text-white">
                            {user.name}
                          </div>
                          <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {user.email}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 space-y-1">
                        {userNavigation.map(item => {
                          return Object.keys(item).find(x => x === "action") ? (
                            <DisclosureButton
                              key={item.name}
                              as="button"
                              onClick={item.action}
                              className="w-full text-left block px-4 py-2 text-base font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white">
                              {item.name}
                            </DisclosureButton>
                          ) : (
                            <DisclosureButton
                              key={item.name}
                              as={Link}
                              to={item.href}
                              className="block px-4 py-2 text-base font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white">
                              {item.name}
                            </DisclosureButton>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <Link
                      to="/sign-in"
                      className="border-transparent text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white block pt-1 pb-2 pl-3 pr-4 text-base font-medium">
                      Sign in&nbsp;<span aria-hidden="true">&rarr;</span>
                    </Link>
                  )}
                </div>
              </DisclosurePanel>
            </>
          )}
        </Disclosure>

      <main
        ref={mainScrollRef}
        id="app-scroll-container"
        className="min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]">
        <div className="mx-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
