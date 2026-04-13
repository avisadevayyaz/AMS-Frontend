import { useFormik } from "formik";
import HolidaysAddScreen from "../../../../components/screens/HomeScreens/HolidaysScreen/HolidaysAddScreen/HolidaysAddScreen";
import React, { useState } from "react";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
// import { CreateHoliday, UpdateHoliday } from "../../../../redux/Holiday/action";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import {
  selectCreateHolidayDetailLoader,
  selectUpdateHolidayDetailLoader,
} from "../../../../selectors/selectors";
import { useLocation, useNavigate } from "react-router-dom";
import { CreateHoliday, UpdateHoliday } from "../redux/action";

const HolidaysAdd = () => {
  const Addloader = useSelector(selectCreateHolidayDetailLoader);
  const Updateloader = useSelector(selectUpdateHolidayDetailLoader);
  const [addloading, Setaddloading] = useState(false);
  const dispatch = useDispatch();
  const { state } = useLocation();
  const navigate = useNavigate();
  const editingHoliday = state?.holiday || null;
  const cleanedDates =
    editingHoliday?.dates?.length > 0
      ? editingHoliday.dates.map((d) => d.split("T")[0])
      : [""];

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: editingHoliday?.name || "",
      type: editingHoliday?.type || "other",
      dates: cleanedDates,
      description: editingHoliday?.description || "",
      status: editingHoliday?.status || "inactive",
      createdBy: editingHoliday?.createdBy || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Holiday name is required"),
      type: Yup.string().oneOf(["national", "company", "religious", "other"]),
      dates: Yup.array().of(Yup.date().required("Date is required")),
      description: Yup.string(),
      status: Yup.string().oneOf(["active", "inactive"]),
    }),
    onSubmit: async (values) => {
      Setaddloading(true);
      try {
        const payload = {
          ...(editingHoliday?._id && { id: editingHoliday._id }),
          name: values.name,
          type: values.type,
          dates: values.dates,
          description: values.description,
          status: values.status,
          createdBy: values.createdBy,
        };
        if (editingHoliday) {
          await dispatch(UpdateHoliday(payload));
          showSuccessToast("Update Holiday successfully");
          navigate("/holidays/list");
        } else {
          await dispatch(CreateHoliday(payload));
          showSuccessToast("Create Holiday successfully");
          Setaddloading(false);
        }
      } catch (error) {
        showErrorToast(error);
      } finally {
        formik.resetForm();
        Setaddloading(false);
      }
    },
  });

  return (
    <HolidaysAddScreen
      editingHoliday={editingHoliday}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      loading={addloading}
      setFieldValue={formik.setFieldValue}
      touched={formik.touched}
      values={formik.values}
      errors={formik.errors}
      Updateloader={Updateloader}
      formik={formik}
    />
  );
};

export default HolidaysAdd;
