import { useContext } from "react";
import CounterContext from "./CounterContexts";

function AnotherDisplay() {
  const { count } = useContext(CounterContext);

  return <p>Current Value: {count}</p>;
}

export default AnotherDisplay;
