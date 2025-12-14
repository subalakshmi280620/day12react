import { useContext } from "react";
import AuthContext from "./AuthContext";

function Dashboard() {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in 🎉</p>
    </div>
  );
}

export default Dashboard;
