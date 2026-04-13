import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import LeavePolicyScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/LeavePolicy/LeavePolicyScreen";

const LeavePolicy = () => {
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
      sickLeave: companyData?.leavePolicy?.sickLeave || "",
      casualLeave: companyData?.leavePolicy?.casualLeave || "",
    },
    validationSchema: Yup.object({
      sickLeave: Yup.number().required("Required"),
      casualLeave: Yup.number().required("Required"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const payload = {
          screenName: "leavePolicy",
          data: {
            sickLeave: Number(values.sickLeave),
            casualLeave: Number(values.casualLeave),
          },
        };

        await dispatch(updateCompany(payload));
        showSuccessToast("Leave Policy updated successfully");

        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <LeavePolicyScreen
      formik={formik}
      loading={loading || updateLoader}
      values={formik.values}
      errors={formik.errors}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
      initialValues={formik.initialValues}
    />
  );
};

export default LeavePolicy;
