import { useContext } from "react";
import UserContext from "./UserContext";

function ComponentB() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Component B</h2>
      <p>Welcome {user.name}!</p>
    </div>
  );
}

export default ComponentB;
