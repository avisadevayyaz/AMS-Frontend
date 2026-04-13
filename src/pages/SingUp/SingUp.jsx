import React from "react";
import SingUpScreen from "../../components/screens/SingupScreen/SingUpScreen";

import { selectAuthLoader } from "../../selectors/selectors";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { dashboardRoutes } from "../../utils/utils";

import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { singup } from "./redux/action";
import { showErrorToast, showSuccessToast } from "../../utils/toastUtils";

const SingUp = () => {
  const [passwordshow1, setpasswordshow1] = useState(false);
  const authLoader = useSelector(selectAuthLoader);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      remember: false,
    },
    onSubmit: async (values) => {
      try {
        const result = await dispatch(singup(values));
        showSuccessToast("Signup successfully");

        // Navigate to dashboard based on user role
        const userRole = result?.role || "employee";
        const dashboardPath =
          dashboardRoutes[userRole] || "/dashboard/employee";
        navigate(dashboardPath);
      } catch (error) {
        console.log("error", error);
        showErrorToast(error);
      }
    },
    validationSchema: Yup.object().shape({
      name: Yup.string()
        .min(2, "Name is too short")
        .max(50, "Name is too long")
        .required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string()
        .min(4, "Password is too short")
        .max(20, "Password is too long")
        .required("Required"),
    }),
  });

  return (
    <SingUpScreen
      setpasswordshow1={setpasswordshow1}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      passwordshow1={passwordshow1}
      handleValue={formik.values}
      touched={formik.touched}
      errors={formik.errors}
      loader={authLoader}
      formik={formik}
    />
  );
};

export default SingUp;
