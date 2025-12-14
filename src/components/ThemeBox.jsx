import { useContext } from "react";
import ThemeContext from "./themeswitch";

function ThemeBox() {
  const { theme } = useContext(ThemeContext);

  const styles = {
    padding: "20px",
    marginTop: "20px",
    backgroundColor: theme === "dark" ? "#333" : "#eee",
    color: theme === "dark" ? "#fff" : "#000",
  };

  return (
    <div style={styles}>
      <h2>{theme.toUpperCase()} THEME</h2>
      <p>This box changes with theme</p>
    </div>
  );
}

export default ThemeBox;
