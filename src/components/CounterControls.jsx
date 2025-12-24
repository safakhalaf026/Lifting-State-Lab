import "./counter.css";
import { useState } from "react";

function CounterControls({count, countMinus, countPlus}) {
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={() => countMinus(count)}
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={() => countPlus(count)}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
