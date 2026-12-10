import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const UserContext = createContext(null);

const defaultUser = {
  name: "Alex Morgan",
  email: "alexmorgan@gmail.com",
  about: "Creative thinker who loves technology and design.",
};

const validThemes = ["light", "dark", "purple", "rose"];

export function UserProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("rouge-theme");

    return validThemes.includes(savedTheme)
      ? savedTheme
      : "light";
  });

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("rouge-user");

      return savedUser
        ? { ...defaultUser, ...JSON.parse(savedUser) }
        : defaultUser;
    } catch {
      return defaultUser;
    }
  });

  // Save theme whenever it changes
  useEffect(() => {
    localStorage.setItem("rouge-theme", theme);
  }, [theme]);

  // Save user whenever details change
  useEffect(() => {
    localStorage.setItem("rouge-user", JSON.stringify(user));
  }, [user]);

  // Toggle between light and dark
  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  };

  // Update user information
  const updateUser = (updatedUser) => {
    setUser((previousUser) => ({
      ...previousUser,
      ...updatedUser,
    }));
  };

  // Change theme safely
  const changeTheme = (newTheme) => {
    if (validThemes.includes(newTheme)) {
      setTheme(newTheme);
    }
  };

  // Reset all preferences
  const resetPreferences = () => {
    setTheme("light");
    setUser(defaultUser);

    localStorage.setItem("rouge-theme", "light");
    localStorage.setItem("rouge-user", JSON.stringify(defaultUser));
  };

  return (
    <UserContext.Provider
      value={{
        theme,
        setTheme: changeTheme,
        toggleTheme,
        user,
        setUser,
        updateUser,
        resetPreferences,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUser must be used inside UserProvider"
    );
  }

  return context;
}