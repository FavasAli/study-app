import React, { useState } from "react";

const ChildOne = ({ name, changeFun }) => {
  return (
    <>
      One
      <input type="text" value={name} onChange={(e)=>changeFun(e.target.value)} />
    </>
  );
};

const ChildTwo = ({ name }) => {
  return <>Two{name}</>;
};

let a = 5;
function outer() {
  let a = 10;
  function inner() {
    console.log(a); // ?
  }
  return inner;
}
let fn = outer();
fn();


const funcs = [];
for (let i = 0; i < 3; i++) {
  funcs.push(() => console.log(i));
}
funcs[0](); // ?
funcs[1](); // ?
funcs[2](); // ?
console.log("🚀 ~ funcs:", funcs)

let r = 1;
{
  var rd 
  console.log("🚀 ~ rd:", rd)
  rd= rd + 1;
  console.log(rd); // ?
}


const ChildParentConnection = () => {
  const [name, setname] = useState('');

  return (
    <>
      <div>ChildParentConnection</div>
      <ChildOne changeFun={setname} name={name} />
      <ChildTwo name={name} />
    </>
  );
};

export default ChildParentConnection;
