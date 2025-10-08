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
  // console.log("🚀 ~ JsQuestions ~ arr3:", arr3)
  //end

  //print IM GOOD instead of your name using array

  const aa = ["favas", "ndeodaned", "favas", "oefmkiafm", "favas"];
  const newArr1 = aa.map((item) => (item === "favas" ? "IM GOOD" : item));
  // console.log("🚀 ~ JsQuestions ~ newArr1:", newArr1)

  //end

  // chcek the srting is palindrom or not using for loop

  const word = "ABCBA";

  let isPalindrom = true;

  for (let i = 0; i < word.length / 2; i++) {
    if (word[i] !== word[word.length - 1 - i]) {
      isPalindrom = false;
      break;
    }
  }

  // console.log("🚀 ~ JsQuestions ~ isPalindrom:", isPalindrom)
  //end
  // read and print elements of an array using recursion

  const arr4 = [1, 2, 4, 5, 6];

  const printArr = (arr, i = 0) => {
    if (i >= arr.length) return;
    console.log(arr[i]);
    printArr(arr, i + 1);
  };

  // printArr(arr4)
  //end

  //  find all negetive elements in an arrray
  const arr5 = [1, 2, 4, 5, 6, -7, -8, -9];
  const negetive = [];
  for (let i = 0; i < arr5.length; i++) {
    if (arr5[i] < 0) {
      negetive.push(arr5[i]);
    }
  }
  // console.log("🚀 ~ JsQuestions ~ negetive:", negetive);

  //end

  // sum of whole array elements using recursion

  const arr6 = [1, 2, 4, 5, 7, 8, 9];

  const sumofelements = (arr, i = 0) => {
    if (i >= arr.length) return 0;
    return arr[i] + sumofelements(arr, i + 1);
  };

  const sum = sumofelements(arr6);
  // console.log("🚀 ~ JsQuestions ~ sum:", sum)

  //end

  // find max number and minimum number of array using recursion
  const arr7 = [10, 2, 4, 5, 7, 8, 9];
  var max = 0;
  var min = arr7[0];

  const findMaxMinFucntion = (arr, i = 0) => {
    if (i >= arr.length) return;
    if (max < arr[i]) max = arr[i];
    if (min > arr[i]) min = arr[i];

    findMaxMinFucntion(arr, i + 1);
  };
  findMaxMinFucntion(arr7);
  // console.log("🚀 ~ JsQuestions ~ max:", max);
  // console.log("🚀 ~ JsQuestions ~ min:", min);

  //end

  // second largest element in an array
  const arr8 = [10, 2, 4, 5, 7, 8, 9];

  arr8.sort((a, b) => b - a);
  // console.log("🚀 ~ JsQuestions ~ arr8:", arr8[1]);
  //end

  // count total number or odd and even numbers of the array
  const arr9 = [10, 2, 4, 5, 7, 8, 9];

  var oddNumber = 0;
  var evenNumber = 0;

  arr9.map((item) => {
    if (item % 2 == 0) {
      evenNumber++;
    } else {
      oddNumber++;
    }
  });

  // console.log("🚀 ~ JsQuestions ~ oddNumber:", oddNumber);
  // console.log("🚀 ~ JsQuestions ~ evenNumber:", evenNumber);

  //end

  // count total number of negetive elements in the array
  const arrr1 = [10, -2, 4, 5, 7, 8, 9];
  var negetive1 = 0;
  arrr1.map((item) => {
    if (item < 0) negetive1++;
  });
  // console.log("🚀 ~ JsQuestions ~ negetive1:", negetive1)
  //end

  // copy all elemnts of an array to another array

  const arrr2 = [10, -2, 4, 5, 7, 8, 9];

  const arr21 = [...arrr2];
  // console.log("🚀 ~ JsQuestions ~ arr21:", arr21)
  //end

  // insert an element to an array
  const arrr3 = [10, -2, 4, 5, 7, 8, 9];
  const value8 = 100;
  const index6 = 1;

  arrr3.splice(index6, 0, value8);
  // console.log("🚀 ~ JsQuestions ~ arrr3:", arrr3)
  //end

  // delete an element from an specific position of the array --- splice is destructive an will damage the original array
  const arrr4 = [10, -2, 4, 5, 7, 8, 9];
  const index4 = 1;

  arrr4.splice(index4, 1);
  // console.log("🚀 ~ JsQuestions ~ arrr3:", arrr4);
  //end

  // conut frequency of each elements
  const arrr5 = [1, 1, 2, 3, 3];

  const freq = {};

  for (let i = 0; i < arrr5.length; i++) {
    let num = arrr5[i];
    freq[num] = (freq[num] || 0) + 1;
  }
  // console.log("🚀 ~ JsQuestions ~ freq:", freq);

  //end
  //unique elements of an array - will not consider here the number in multiple times
  const arrr6 = [1, 1, 2, 3];
  const freq3 = arrr6.reduce((acc, num) => {
    acc[num] = (acc[num] || 0) + 1;
    return acc;
  }, {});

  const uniq = Object.keys(freq3)
    .filter((key) => freq3[key] === 1)
    .map(Number);
  // console.log("🚀 ~ JsQuestions ~ uniq:", uniq);
  //end

  // count the total number of duplicate elements in an array
  const arrr7 = [5, 6, 7, 6, 7];

  const freq4 = arrr7.reduce((acc, num) => {
    acc[num] = (acc[num] || 0) + 1;
    return acc;
  }, {});

  const duplicateCount = Object.keys(freq4).filter(
    (item) => freq4[item] > 1
  ).length;
  // console.log("🚀 ~ JsQuestions ~ duplicateCount:", duplicateCount)

  //end
  // delete all duplicate elements from the array
  const ar1 = [1, 2, 2, 3, 4, 4, 5];
  const uniqq = [];
  ar1.map((item) => {
    if (!uniqq.includes(item)) uniqq.push(item);
  });
  // console.log("🚀 ~ JsQuestions ~ uniqq:", uniqq); //[1, 2, 3, 4, 5]

  // if u want [1,3,5] like remove whole duplicate

  const frr = ar1.reduce((acc, num) => {
    acc[num] = (acc[num] || 0) + 1;
    return acc;
  }, {});

  const withOutDup = Object.keys(frr)
    .filter((item) => frr[item] === 1)
    .map(Number);
  // console.log("🚀 ~ JsQuestions ~ withOutDup:", withOutDup) // [1, 3, 5]

  // end

  // merge 2 arr to 3rd arry
  const one = [1, 2, 3];
  const two = [4, 5, 6];
  const three = [...one, ...two];
  // console.log("🚀 ~ JsQuestions ~ three:", three)

  // end

  // reverse of an array
  const one1 = [1, 2, 3];
  for (let i = 0; i < one1.length / 2; i++) {
    let temp = [];

    temp = one1[i];
    one1[i] = one1[one1.length - i - 1];
    one1[one1.length - i - 1] = temp;
  }
  // console.log("🚀 ~ JsQuestions ~ one1:", one1);
  //end

  // seperate odd and even to difrent arrays
  const ar2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const odd = [];
  const even = [];
  ar2.map((item) => {
    if (item % 2 === 0) {
      even.push(item);
    } else {
      odd.push(item);
    }
  });
  // console.log("🚀 ~ JsQuestions ~ odd:", odd)
  // console.log("🚀 ~ JsQuestions ~ even:", even)
  //end

  // find an element from an array
  const ar3 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const val = 6;
  const ff = ar3.find((item) => item === val);
  // console.log("🚀 ~ JsQuestions ~ ff:", ff); // return [6]

  // if u need boolean results
  const fff = ar3.includes(val);
  // console.log("🚀 ~ JsQuestions ~ fff:", fff);
  //end

  //sort odd and even number of the array seperately
  const eee = [5, 4, 6, 7, 9, 2, 54, 5, 2, 5, 10];
  const oddsort = eee.filter((item) => item % 2 === 1).sort((a, b) => a - b);
  // console.log("🚀 ~ JsQuestions ~ oddsort:", oddsort)

  const evensort = eee.filter((t) => t % 2 === 0).sort((a, b) => a - b);
  // console.log("🚀 ~ JsQuestions ~ evensort:", evensort)
  //end

  //left rotation of the array using shift
  const one2 = [1, 2, 3];
  const functoion = (arr, pos) => {
    for (let i = 0; i < pos; i++) {
      const firstPos = arr.shift();
      arr.push(firstPos);
    }

    return arr;
  };

  functoion(one2, 2);
  console.log("🚀 ~ JsQuestions ~ one2:", one2);

  // count frequencie of array elemeent and print that in an array

  const ar4 = [1, 2, 1, 2, 3, 4, 5, 3, 3, 3, 1];
  const freeq = ar4.reduce((acc, num) => {
    acc[num] = (acc[num] || 0) + 1;
    return acc;
  }, {});

  const arrMode = Object.entries(freeq).map(([num, count]) => (
    {
      num: Number(num),
      count,
    }
));
  // console.log("🚀 ~ JsQuestions ~ arrMode:", arrMode);

  const numbers = [1, 2, 3, 4];

const sum2 = numbers.reduce((acc, curr) => acc + curr, 0);
// console.log("🚀 ~ JsQuestions ~ sum2:", sum2)

const arry1 = [
  { id: 1, value: 'a' },
  { id: 2, value: 'b' },
  { id: 3, value: 'c' },
  { id: 4, value: 'd' }
];

const arr2 = [
  { id: 3, value: 'x' },
  { id: 4, value: 'y' },
  { id: 5, value: 'z' }
];

const uniq1 = arry1.filter(item=> !arr2.some(a=>a.id === item.id))
console.log("🚀 ~ JsQuestions ~ uniq1:", uniq1)

  return <div>JsQuestions</div>;
};

export default JsQuestions;
