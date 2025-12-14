import { useContext } from "react";
import AuthContext from "./AuthContexts";

function Login() {
  const { login } = useContext(AuthContext);

  return (
    <div>
      <h2>Please Login</h2>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;
