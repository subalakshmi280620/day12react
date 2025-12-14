import { useState } from "react";
import { useContext } from "react";

import UserContext from "./components/UserContext";
import CounterContext from "./components/CounterContext";

import ThemeProvider from "./components/ThemeProvider";
import ThemeToggle from "./components/ThemeToggle";
import ThemeBox from "./components/ThemeBox";

import AuthProvider from "./components/AuthProvider";
import AuthContext from "./components/AuthContexts";

import Parent from "./components/Parent";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

import CounterProvider from "./components/CounterProvider";
import CounterControls from "./components/CounterControls";
import CounterDisplay from "./components/CounterDisplay";
import AnotherDisplay from "./components/AnotherDisplay";

import LanguageProvider from "./components/LanguageProvider";
import LanguageSelector from "./components/LanguageSelector";
import Greeting from "./components/Greeting";
import Profile from "./components/Profile";

function AppContent() {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <>
      <Navbar />
      {isLoggedIn ? <Dashboard /> : <Login />}
    </>
  );
}

function App() {
  const user = { name: "John Wick", age: 30 };
  const [count, setCount] = useState(0);

  return (
    <UserContext.Provider value={user}>
      <CounterContext.Provider value={count}>
        <ThemeProvider>
          <AuthProvider>
            <CounterProvider>
              <LanguageProvider>
                <h1>Context API Example</h1>
                <button onClick={() => setCount(count + 1)}>+</button>
                <Parent />

                <h1>Theme Switcher</h1>
                <ThemeToggle />
                <ThemeBox />

                <AppContent />
                <h1>Counter with Context</h1>
                <CounterDisplay />
                <CounterControls />
                <AnotherDisplay />

                <h1>Language Selector</h1>
                <LanguageSelector />
                <Greeting />
                <Profile />
              </LanguageProvider>
            </CounterProvider>
          </AuthProvider>
        </ThemeProvider>
      </CounterContext.Provider>
    </UserContext.Provider>
  );
}

export default App;