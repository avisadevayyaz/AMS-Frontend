import CreatePassword from "../../components/screens/Create_Password/CreatePassword";
import { sendOtp, updatePassword, verifyOtp } from "../Login/redux/action";
import VerifyOtp from "../../components/screens/VerifyOtp/VerifyOtp";
import SendOtp from "../../components/screens/SendOtp/SendOtp";
import { selectAuthLoader } from "../../selectors/selectors";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const ForgetPassword = () => {
  const [verifyEmail, setVerifyEmail] = useState(false);
  const [sendEmail, setSendEmail] = useState(false);
  const loader = useSelector(selectAuthLoader);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object().shape({
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
    }),
    onSubmit: async (values) => {
      try {
        const { status } = await dispatch(
          sendOtp({ email: formik.values.email, method: "reset" })
        );

        if (status === 200) {
          setSendEmail(true);
        }
      } catch (error) {
      }
    },
  });

  const handleVerifyOtp = async (e, otp) => {
    e.preventDefault();
    try {
      const { status } = await dispatch(
        verifyOtp({ email: formik.values.email, otp })
      );
      if (status === 200) {
        setVerifyEmail(true);
      }
    } catch (error) {
    }
  };

  const handleCreatePassword = async () => {
    try {
      if (!formik.values.password || !formik.values.confirmPassword) {
        formik.setErrors({
          password: "Password is required",
          confirmPassword: "Password is required",
        });
        return;
      } else if (formik.values.password !== formik.values.confirmPassword) {
        formik.setErrors({ confirmPassword: "Password mismatch" });
        return;
      }
      const { status } = await dispatch(
        updatePassword({
          password: formik.values.password,
          email: formik.values.email,
        })
      );
      if (status === 200) {
        navigate(-1);
      }
    } catch (error) {
    }
  };

  return (
    <>
      {!sendEmail ? (
        <>
          <SendOtp
            handleSendEmail={formik.handleSubmit}
            handleChange={formik.handleChange}
            handleValue={formik.values.email}
            touched={formik.touched}
            error={formik.errors}
            loader={loader}
          />

          <VerifyOtp
            handleVerifyOtp={handleVerifyOtp}
            email={formik.values.email}
          />

          <CreatePassword
            handleCreatePassword={handleCreatePassword}
            handleChange={formik.handleChange}
            handleValue={formik.values}
            touched={formik.touched}
            error={formik.errors}
            loader={loader}
          />


        </>

      ) : !verifyEmail ? (
        <VerifyOtp
          handleVerifyOtp={handleVerifyOtp}
          email={formik.values.email}
        />
      ) : (
        <CreatePassword
          handleCreatePassword={handleCreatePassword}
          handleChange={formik.handleChange}
          handleValue={formik.values}
          touched={formik.touched}
          error={formik.errors}
          loader={loader}
        />
      )}
    </>
  );
};

export default ForgetPassword;
