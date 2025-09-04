import logo from "./logo.svg";
import "./App.css";
import { useEffect, useLayoutEffect } from "react";
import InterviewDivExchange from "./interview-div-exchange";
import JsPractise from "./js-practise";
import JsQuestions from "./js-questions";



function App() {
  // function test() {
  //   var a = 10;

  //   let q = 5;
  //   if (1 < 10) {
  //     var e = 20;
  //     var e = 50;
  //     console.log("🚀 ~ test ~ e:", e);

  //     let b = 40;
  //     console.log("🚀 ~ test ~ b:", b);
  //   }
  // }
  // test();

//   function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
// const a =[6,1,2,3,5,6,2,1,5]

// const unique =[]

// a.map((item,i)=>{
//     if(!unique.includes(item)){
//         unique.push(item)
//     }
// })
// console.log(unique)




// const closureExample = outer();
// closureExample();
// closureExample();
// closureExample();

  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       dd <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <>
    {/* <InterviewDivExchange /> */}
    {/* <JsPractise/> */}
    <JsQuestions/>
    </>
  );
}

export default App;
