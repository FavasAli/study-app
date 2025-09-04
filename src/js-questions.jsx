import React from "react";

const JsQuestions = () => {
  // how to insert a values into a desire position
  const arr = [1, 2, 4, 5, 6];
  const index = 5;
  const value = 100;

  const newArr = arr.reduce((acc, cur, i) => {
    if (i === index) acc.push(value);
    acc.push(cur);
    return acc;
  }, []);

  if (arr.length === index) {
    // when need to place after last element
    newArr.push(value);
  }
  // console.log("🚀 ~ JsQuestions ~ newArr:", newArr)

  //end

  // remove duplicated of an array

  const arr1 = [1, 2, 3, 4, 5, 6, 1, 2, 3, 5, 4];

  const unique = [];
  arr1.map((item) => {
    if (!unique.includes(item)) {
      unique.push(item);
    }
  });
  // console.log("🚀 ~ JsQuestions ~ unique:", unique)
  //end

  // delete element from array in a specific position 
  //   WE CAN USER splice (WILL WE A DESTRUCTIVE) of toSpliced() (NON DESTRUCTIVE) 
  //   with splice we can delete the index position element and rpelace with another element
  //  like arr3.splice(index,1,99) 1 => how many elements needs to delete

  const arr3 = [1, 2, 4, 5, 6];
  const index1 = 3;
  arr3.splice(index1, 1);
  console.log("🚀 ~ JsQuestions ~ arr3:", arr3)

  return <div>JsQuestions</div>;
};

export default JsQuestions;
