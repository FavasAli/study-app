import React from "react";

const JsString = () => {
  //srting reverse

  const str = "Favas";
  const reversed = str.split("").reverse().join("");
  console.log("🚀 ~ JsQuestions ~ reversed:", reversed);

  // Palindrom or not

  const isPalintrom = (str) => {
    const cleared = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleared === cleared.split("").reverse().join("");
  };
  console.log(isPalintrom("A man, a plan, a canal, Panama")); // true

  // Charector frequency

  const charFreq = (str) => {
    return str.split('').reduce((acc,ch)=>{
        acc[ch]=(acc[ch] || 0)+1
        return acc
    },{})
  };

  console.log(
    "🚀 ~ JsString ~   charFreq('FFee rr f'):",
    charFreq("aaaaaaaaddddddddd")
  );
  return <div>JsString</div>;
};

export default JsString;
