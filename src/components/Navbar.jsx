import { useContext } from "react";
import AuthContext from "./AuthContexts";

function Navbar() {
  const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: 10, background: "#ddd" }}>
      <span>Status: {isLoggedIn ? "Logged In" : "Logged Out"}</span>
      {isLoggedIn && (
        <button onClick={logout} style={{ marginLeft: 10 }}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
