import React, { useState } from "react";

const CounterIncreamnet = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>CounterIncreamnet</div>
      <div>{count}</div>
      <div>
        <button onClick={() => setCount(count + 1)}>increament</button>
        <button onClick={() => setCount(count - 1)}>decreament</button>
        <button onClick={() => setCount(0)}>reset</button>
      </div>
    </>
  );
};

export default CounterIncreamnet;
