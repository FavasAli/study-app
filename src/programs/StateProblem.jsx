import { useState } from "react";

const StateProblem = () => {
  const [left, setLeft] = useState(10);
  const [right, setRight] = useState(0);

  const leftsectionhandler = () => {
    setLeft((pre) => pre - 1);
    setRight((pre) => pre + 1);
  };
  const rightsectionhandler = () => {
        setLeft((pre) => pre + 1);
    setRight((pre) => pre - 1);
  };

  return (
    <>
      <button onClick={leftsectionhandler}>left - {left}</button>
      <br />
      <button onClick={rightsectionhandler}>rght - {right}</button>
    </>
  );
};

export default StateProblem;
