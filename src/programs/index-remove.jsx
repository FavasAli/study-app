import React, { useState } from "react";

const IndexRemove = () => {
  const [name, setName] = useState([
    "aaaa",
    "bbbbb",
    "cccc",
    "dddd",
    "eeee",
    "jjjj",
  ]);

  const removeItem=(index)=>{
 setName(name.filter((__,ind)=>ind!==index))
  }
  return (
    <>
      <div>IndexRemove</div>
      <h1>Names</h1>
      {name.map((item,index) => (
        <div style={{ display: "flex", justifyContent: "start" }}>
          <p>{item}</p>
          <button onClick={()=>removeItem(index)}>remove</button>
        </div>
      ))}
    </>
  );
};

export default IndexRemove;
