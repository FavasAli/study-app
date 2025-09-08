import React, { useState } from "react";

const LoginCheck = () => {
  const [isLogin, setIsLogin] = useState(false);
  return (
    <>
      <div style={{paddingBottom:"10px"}}>LoginCheck</div>
      {isLogin ? (
        <>
          <div>Welcome boi</div>
          <button onClick={() => setIsLogin(false)}>Logout</button>
        </>
      ) : (
        <>
          <button onClick={() => setIsLogin(true)}>Login</button>
        </>
      )}
    </>
  );
};

export default LoginCheck;
