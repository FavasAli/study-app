import React, { useState } from "react";

const ValidationCheck = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ email: "", password: "" });

//   .trim() used to remove whitespaces of both sides of the string


    //   <input
    //       onChange={(e) => setEmail(e.target.value)}
    //       type="text"
    //       value={email}  // with this the input is controlled otherwise its  unconrtolled input  
    //       placeholder="Enter email"
    //     />

    // what is uncontrolled input
    // not connected to react state sysmet of hook , however the browser DOM managed the input values dircttly
    // 

  const sumbmitform = (e) => {
    e.preventDefault();
    let valid = true;
    let erros = { email: "", password: "" };
    if (email.trim()  === "") {
      erros.email = "Email is required";
      valid = false;
    }
    if (password.trim()  === "") {
      erros.password = "Password is required";
      valid = false;
    }

    setError(erros);
    if (valid) {
      console.log("Form submitted!", { email, password });
      // You can reset things here or call an API
    }
  };
  return (
    <>
      <div>ValidationCheck</div>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          width: "250px",
          margin: "auto",
        }}
      >
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          value={email}
          placeholder="Enter email"
        />
        {error.email && <p style={{color:'red'}}>{error.email}</p>}
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          value={password}
          placeholder="Enter Password"
        />
        {error.password && <p style={{color:'red'}}>{error.password}</p>}

        <button onClick={sumbmitform}>submit</button>
      </form>
    </>
  );
};

export default ValidationCheck;
