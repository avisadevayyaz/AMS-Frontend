import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import NotificationSettingsScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/NotificationSettings/NotificationSettingsScreen";

const NotificationSettings = () => {
  const dispatch = useDispatch();
  const companyState = useSelector(selectCompany);
  const updateLoader = useSelector(selectCompanyUpdateLoader);
  const companyData = companyState?.data || null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);

  const notificationSettings = companyData?.notificationSettings || {};

  const initialValues = {
    emailNotifications: notificationSettings.emailNotifications || false,
    leaveRequestNotification: notificationSettings.leaveRequestNotification || false,
    loanRequestNotification: notificationSettings.loanRequestNotification || false,
    attendanceReminder: notificationSettings.attendanceReminder || false,
    birthdayNotification: notificationSettings.birthdayNotification || false,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const payload = {
          screenName: "notificationSettings",
          data: { ...values },
        };
        await dispatch(updateCompany(payload));
        showSuccessToast("Notification settings updated successfully");
        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <NotificationSettingsScreen
      formik={formik}
      loading={loading || updateLoader}
      values={formik.values}
      handleSubmit={formik.handleSubmit}
      setFieldValue={formik.setFieldValue}
      initialValues={initialValues}
    />
  );
};

export default NotificationSettings;
