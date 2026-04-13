import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import SystemSettingsScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/SystemSettings/SystemSettingsScreen";

const SystemSettings = () => {
  const dispatch = useDispatch();
  const companyState = useSelector(selectCompany);
  const updateLoader = useSelector(selectCompanyUpdateLoader);
  const companyData = companyState?.data || null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);

  const systemSettings = companyData?.systemSettings || {};

  const initialValues = {
    autoMarkAbsent: systemSettings.autoMarkAbsent || false,
    autoMarkTime: systemSettings.autoMarkTime || "",
    allowBackdatedAttendance: systemSettings.allowBackdatedAttendance || false,
    maxBackdatedDays: systemSettings.maxBackdatedDays || 0,
    allowFutureAttendance: systemSettings.allowFutureAttendance || false,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const payload = {
          screenName: "systemSettings",
          data: { ...values },
        };
        await dispatch(updateCompany(payload));
        showSuccessToast("System settings updated successfully");
        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
   <SystemSettingsScreen
  formik={formik}
  loading={loading || updateLoader}
  values={formik.values}
  handleSubmit={formik.handleSubmit}
  setFieldValue={formik.setFieldValue}
  initialValues={initialValues} 
/>

  );
};

export default SystemSettings;
