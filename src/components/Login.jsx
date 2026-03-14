import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate(); // ✅ define navigate

  const goToDashboard = () => {
    navigate("/dashboard"); // change route if needed
  };

  const showValue = () => {
    alert("From login page: " + localStorage.getItem("studid")); // ✅ correct key
  };

  return (
    <div>
      <h1>Login page</h1>

      <button onClick={goToDashboard}>Go to Dashboard Page</button>
      <button onClick={showValue}>Value of studid</button>
    </div>
  );
};

export default Login;
