import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import AttendacePolicyScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/AttendacePolicy/AttendacePolicyScreen";

const AttendancePolicy = () => {
  const dispatch = useDispatch();

  const companyData = useSelector(selectCompany)?.data || {};
  const updateLoader = useSelector(selectCompanyUpdateLoader);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      lateThreshold: companyData?.attendancePolicy?.lateThreshold || "",
      halfDayThreshold: companyData?.attendancePolicy?.halfDayThreshold || "",
      overtimeEnabled: companyData?.attendancePolicy?.overtimeEnabled || false,
      overtimeRate: companyData?.attendancePolicy?.overtimeRate || "",
    },
    validationSchema: Yup.object({
      lateThreshold: Yup.number().required("Late Threshold is required"),
      halfDayThreshold: Yup.number().required("Half Day Threshold is required"),
      overtimeEnabled: Yup.boolean().required("Overtime Enabled is required"),
      overtimeRate: Yup.number().required("Overtime Rate is required"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const payload = {
          screenName: "attendancePolicy",
          data: {
            lateThreshold: Number(values.lateThreshold),
            halfDayThreshold: Number(values.halfDayThreshold),
            overtimeEnabled: values.overtimeEnabled,
            overtimeRate: Number(values.overtimeRate),
          },
        };

        await dispatch(updateCompany(payload));
        showSuccessToast("Attendance Policy updated successfully");

        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <AttendacePolicyScreen
      formik={formik}
      loading={loading || updateLoader}
      values={formik.values}
      errors={formik.errors}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
      setFieldValue={formik.setFieldValue}
        initialValues={formik.initialValues}
    />
  );
};

export default AttendancePolicy;
