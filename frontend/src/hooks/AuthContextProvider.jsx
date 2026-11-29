import { useCallback, useEffect, useMemo, useState } from "react";
import { getUser, signOut, updatePreferences } from "../data/repository";
import { setGlobalCurrency } from "../util";
import PropTypes from "prop-types";
import AuthContext from "./AuthContext";

export default function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(() => {
    try {
      return localStorage.getItem("privacyMode") === "true";
    } catch {
      return false;
    }
  });
  const [showBreakdownEquations, setShowBreakdownEquations] = useState(() => {
    try {
      return localStorage.getItem("showBreakdownEquations") === "true";
    } catch {
      return false;
    }
  });
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved === "light" || saved === "dark" || saved === "system"
        ? saved
        : "system";
    } catch {
      return "system";
    }
  });
  const [systemDark, setSystemDark] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const darkMode = theme === "dark" || (theme === "system" && systemDark);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = e => setSystemDark(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const getUserCallback = useCallback(async () => {
    const response = await getUser();
    if (response.status === 200) {
      setUser(response.data.user);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    getUserCallback();
  }, [getUserCallback]);

  useEffect(() => {
    if (user?.preferences?.currency) {
      setGlobalCurrency(user.preferences.currency);
    }
    if (typeof user?.preferences?.privacyMode === "boolean") {
      setPrivacyMode(user.preferences.privacyMode);
      try {
        localStorage.setItem(
          "privacyMode",
          String(user.preferences.privacyMode)
        );
      } catch {
        // Ignore storage errors
      }
    }
    if (typeof user?.preferences?.showBreakdownEquations === "boolean") {
      setShowBreakdownEquations(user.preferences.showBreakdownEquations);
      try {
        localStorage.setItem(
          "showBreakdownEquations",
          String(user.preferences.showBreakdownEquations)
        );
      } catch {
        // Ignore storage errors
      }
    }
    if (
      user?.preferences?.theme &&
      ["light", "dark", "system"].includes(user.preferences.theme)
    ) {
      setTheme(user.preferences.theme);
      try {
        localStorage.setItem("theme", user.preferences.theme);
      } catch {
        // Ignore storage errors
      }
    }
  }, [user]);

  const setThemePreference = useCallback(
    async (nextTheme, { persistToServer = true } = {}) => {
      if (!["light", "dark", "system"].includes(nextTheme)) return;
      setTheme(nextTheme);
      try {
        localStorage.setItem("theme", nextTheme);
      } catch {
        // Ignore storage errors
      }

      if (user && persistToServer) {
        setUser(prevUser =>
          prevUser
            ? {
                ...prevUser,
                preferences: {
                  ...(prevUser.preferences || {}),
                  theme: nextTheme,
                },
              }
            : prevUser
        );
        await updatePreferences({ theme: nextTheme });
      }
    },
    [user]
  );

  const toggleDarkMode = useCallback(async () => {
    const nextTheme = darkMode ? "light" : "dark";
    await setThemePreference(nextTheme);
  }, [darkMode, setThemePreference]);

  const togglePrivacyMode = useCallback(async () => {
    const nextValue = !privacyMode;
    setPrivacyMode(nextValue);
    try {
      localStorage.setItem("privacyMode", String(nextValue));
    } catch {
      // Ignore storage errors
    }

    if (user) {
      setUser(prevUser =>
        prevUser
          ? {
              ...prevUser,
              preferences: {
                ...(prevUser.preferences || {}),
                privacyMode: nextValue,
              },
            }
          : prevUser
      );
      await updatePreferences({ privacyMode: nextValue });
    }
  }, [privacyMode, user]);

  const toggleShowBreakdownEquations = useCallback(async () => {
    const nextValue = !showBreakdownEquations;
    setShowBreakdownEquations(nextValue);
    try {
      localStorage.setItem("showBreakdownEquations", String(nextValue));
    } catch {
      // Ignore storage errors
    }

    if (user) {
      setUser(prevUser =>
        prevUser
          ? {
              ...prevUser,
              preferences: {
                ...(prevUser.preferences || {}),
                showBreakdownEquations: nextValue,
              },
            }
          : prevUser
      );
      await updatePreferences({ showBreakdownEquations: nextValue });
    }
  }, [showBreakdownEquations, user]);

  const signInUser = user => {
    setUser(user);
  };
  const signOutUser = () => {
    signOut();
    setUser(null);
  };

  // memoize context
  const contextValue = useMemo(
    () => ({
      user,
      loading,
      privacyMode,
      togglePrivacyMode,
      showBreakdownEquations,
      toggleShowBreakdownEquations,
      theme,
      darkMode,
      setThemePreference,
      toggleDarkMode,
      setUser,
      signInUser,
      signOutUser,
    }),
    [
      user,
      loading,
      privacyMode,
      togglePrivacyMode,
      showBreakdownEquations,
      toggleShowBreakdownEquations,
      theme,
      darkMode,
      setThemePreference,
      toggleDarkMode,
    ]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

AuthContextProvider.propTypes = {
  children: PropTypes.element,
};

export { AuthContext };
