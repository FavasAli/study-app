import React, { useEffect, useState } from "react";

const Timer = () => {
  const [milliseconds, setMilliseconds] = useState(90);
  useEffect(() => {
    const intervel = setTimeout(() => {
      setMilliseconds((prev) => prev - 1);
    }, 1000);
    return () => {
      clearInterval(intervel);
    };
  }, [milliseconds]);
  const min = Math.floor(milliseconds / 60)
  const sec = milliseconds % 60

  return <div>Timer {min} : {sec}</div>;
};

export default Timer;
