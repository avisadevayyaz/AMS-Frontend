import LoginScreen from "../../components/screens/loginScreen/LoginScreen";
import { showErrorToast, showSuccessToast } from "../../utils/toastUtils";
import { selectAuthLoader } from "../../selectors/selectors";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./redux/action";
import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";

const Login = () => {

  const [passwordshow1, setpasswordshow1] = useState(false);
  const authLoader = useSelector(selectAuthLoader);
  const dispatch = useDispatch();


  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },
    onSubmit: async (values) => {
      try {
        await dispatch(login(values));
      showSuccessToast("Login successfully");
      } catch (error) {
        console.log("error", error);
       showErrorToast(error);
      }
    },
    validationSchema: Yup.object().shape({
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string()
        .min(4, "Password is too short")
        .max(20, "Password is too long")
        .required("Required"),
    }),
  });

  return (
    <>
      <LoginScreen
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
    </>
  );
};

export default Login;
