import { createContext } from "react";

const UserContext = createContext({
  name: "Guest",
  age: null,
});

export default UserContext;
 