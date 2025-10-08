import React, { useState } from "react";

const CounterIncreamnet = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 shadow-lg rounded-lg mt-8 bg-white">
      <div>CounterIncreamnet</div>
      <div>{count}</div>
      <div className="flex justify-center gap-3">
        <button className="bg-[blue] rounded-md text-white p-2" onClick={() => setCount((pre)=>pre +1)}>increament</button>
        <button className="bg-[red] rounded-md text-white p-2" onClick={() => setCount(count - 1)}>decreament</button>
        <button className="bg-[green] rounded-md text-white p-2" onClick={() => setCount(0)}>reset</button>
      </div>
    </div>
  );
};

export default CounterIncreamnet;
