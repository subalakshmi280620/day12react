import { useContext } from "react";
import UserContext from "./UserContext";
import CounterContext from "./CounterContext";
import ThemeContext from "./ThemeContext";

function Child() {
  const user = useContext(UserContext);
  const count = useContext(CounterContext);
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{ background: theme === "dark" ? "#333" : "#eee", padding: 10 }}>
      <h2>User: {user.name}</h2>
      <h2>Count: {count}</h2>
      <h2>Theme: {theme}</h2>
    </div>
  );
}

export default Child;
