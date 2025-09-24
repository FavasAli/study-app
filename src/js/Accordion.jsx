import React, { useState } from "react";

export const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <>
      <div style={{cursor:'pointer',backgroundColor:'green'}} onClick={onClick}>
        <div>{title}</div>
      </div>
      {isOpen && (<div style={{backgroundColor:'yellow'}}>{content}</div>)}
    </>
  );
};
const Accordion = ({ items }) => {
  const [currIndex, setCurrindex] = useState(null);
  
  const clickhandler = (id) => {
      setCurrindex(id === currIndex ? null : id);
  };
  return (
    <>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          content={item.content}
          title={item.title}
          isOpen={index === currIndex}
          onClick={() => clickhandler(index)}
        />
      ))}
    </>
  );
};

export default Accordion;
