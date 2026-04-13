import { ToastContainer } from "react-toastify";
import { Outlet, useNavigate } from "react-router-dom";
import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SETUP } from "./routes/routes";
import { selectAuthStatus } from "./selectors/selectors";
import { useState } from "react";
import { getApi } from "./utils/api_methods";

function App() {
  const navigate = useNavigate();
  const [firstData, setfirstData] = useState(null);

  const authStatus = useSelector(selectAuthStatus);

  async function isSetup() {
    if (authStatus) {
      return;
    }
    try {
      const response = await getApi({
        url: SETUP,
      });
      console.log("Setup Response", response);

      if (response?.check !== true) {
        navigate("/login");
      } else {
        navigate("/SignUp");
      }
    } catch (error) {
      console.error("Setup check error:", error);
    }
  }

  useEffect(() => {
    isSetup();
  }, []);

  return (
    <>
      <Outlet />
      <ToastContainer />
    </>
  );
}

export default App;
