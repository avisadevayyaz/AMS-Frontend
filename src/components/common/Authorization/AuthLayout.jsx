import { selectAuthStatus, selectRole } from "../../../selectors/selectors";
import { dashboardRoutes } from "../../../utils/utils";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Loader from "../loader/loader";

const AuthLayout = ({ children, authentication = true, allowedRoles = [] }) => {

  const authStatus = useSelector(selectAuthStatus);
  const [loader, setLoader] = useState(true);
  const userRole = useSelector(selectRole);
  const navigate = useNavigate();

  useEffect(() => {
    if (authentication && authStatus !== authentication) {
      navigate("/login");
      setLoader(false);
      return;
    }

    if (!authentication && authStatus === true) {
      navigate(dashboardRoutes[userRole]);
      setLoader(false);
      return;
    }

    if (authentication && allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
      navigate(dashboardRoutes[userRole]);
      setLoader(false);
      return;
    }

    setLoader(false);
  }, [authStatus, navigate, authentication, userRole, allowedRoles]);

  return loader ? (
    <>
      <Loader />
    </>
  ) : (
    <>{children}</>
  );
};

export default AuthLayout;
