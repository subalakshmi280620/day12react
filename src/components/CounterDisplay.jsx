import { useContext } from "react";
import CounterContext from "./CounterContexts";

function CounterDisplay() {
  const { count } = useContext(CounterContext);

  return <h2>Counter: {count}</h2>;
}

export default CounterDisplay;
