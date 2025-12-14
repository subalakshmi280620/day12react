import { useContext } from "react";
import CounterContext from "./CounterContexts";

function CounterControls() {
  const { increment, decrement } = useContext(CounterContext);

  return (
    <div>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
    </div>
  );
}

export default CounterControls;
