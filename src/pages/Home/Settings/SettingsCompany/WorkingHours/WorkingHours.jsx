import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import WorkingHoursScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/WorkingHours/WorkingHoursScreen.jsx";

const WorkingHours = () => {
  const dispatch = useDispatch();

  const companyState = useSelector(selectCompany);
  const updateLoader = useSelector(selectCompanyUpdateLoader);

  const companyData = companyState?.data || null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);


const workingHours = companyData?.workingHours || {};

const initialValues = {
  startTime: workingHours.startTime || "",
  endTime: workingHours.endTime || "",
  lunchStart: workingHours.lunchBreak?.startTime || "",
  lunchEnd: workingHours.lunchBreak?.endTime || "",
  workingDays: workingHours.workingDays || [],
};


  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object({
      startTime: Yup.string().required("Start time is required"),
      endTime: Yup.string().required("End time is required"),
      lunchStart: Yup.string().required("Lunch start is required"),
      lunchEnd: Yup.string().required("Lunch end is required"),
      workingDays: Yup.array().min(1, "Select at least one working day"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const payload = {
          screenName: "workingHours",
          data: {
            startTime: values.startTime,
            endTime: values.endTime,
            workingDays: values.workingDays,
            lunchBreak: {
              startTime: values.lunchStart,
              endTime: values.lunchEnd,
            },
          },
        };

        await dispatch(updateCompany(payload));
        showSuccessToast("Working hours updated successfully");

        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <WorkingHoursScreen
      formik={formik}
      loading={loading || updateLoader}
      values={formik.values}
      errors={formik.errors}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
      setFieldValue={formik.setFieldValue}
      initialValues={initialValues}
      workingHoursData={companyData?.workingHours}
    />
  );
};

export default WorkingHours;
