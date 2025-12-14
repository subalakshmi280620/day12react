import { useContext } from "react";
import UserContext from "./UserContext";

function ComponentA() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Component A</h2>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default ComponentA;
