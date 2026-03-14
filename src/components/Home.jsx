import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate(); // ✅ hook at top level

  const onBtnClick = () => {
    navigate("/login"); // ✅ correct path
    alert("Okieeeeeeeeeeeeeeeeeeeeeeeeee");
  };
  //Set the localstorage student id as 2500030142
  const onBtnClickSet = () => {
localStorage.setItem("studid",2500030142)
localStorage.setItem("name",sajida)
  };
  //remove the item
  const onBtnClickRemove = () => {
localStorage.removeItem("studid")
  };
  //clear the Item
  const onBtnClickClear = () => {
localStorage.setItem("Studid","")
  };
  //clear all items
  const onBtnClickClearAll = () => {
localStorage.clear();
  };


  return (
    <div>
      <h1>Home page</h1>
      <button onClick={onBtnClick}>Go to Login Page</button>

      <table border="1">
        <tr>
          <td>Set Value</td>
          <td>
            <button onClick={onBtnClickSet}>Set Value</button>
          </td>
        </tr>
        <tr>
          <td>Remove Value</td>
          <td>
            <button onClick={onBtnClickRemove}>Remove Value</button>
          </td>
        </tr>
        <tr>
          <td>Clear Value</td>
          <td>
            <button onClick={onBtnClickClear}>Clear Value</button>
          </td>
        </tr>
        <tr>
          <td>Clear LocalStorage</td>
          <td>
            <button onClick={onBtnClickClearAll}>Clear LocalStorage</button>
          </td>
        </tr>





      </table>
    </div>
  );
};

export default Home;