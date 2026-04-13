import CompanyDetailsScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/CompanyDetails/CompanyDetailsScreen";
import {
  selectCompany,
  selectCompanyUpdateLoader,
} from "../../../../../selectors/selectors";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../../../utils/toastUtils";
// import {uploadfile, deleteImage } from "../../../../../utils/api_methods";
// import { UPLOAD_FILE, DELETE_FILE } from "../../../../../routes/routes";
import { updateCompany, getCompany } from "../../redux/action";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const CompanyDetails = () => {
  const dispatch = useDispatch();

  const companyState = useSelector(selectCompany);
  const updateLoader = useSelector(selectCompanyUpdateLoader);

  const companyData = companyState?.data || null;

  const [logoPreview, setLogoPreview] = useState(null);
  const [fileLoader, setFileLoader] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      companyName: companyData?.companyDetails?.companyName || "",
      defferedCut: companyData?.companyDetails?.defferedCut ?? 0,
      yearlyLeaves: companyData?.companyDetails?.yearlyLeaves ?? 0,
      DefferedDuration: companyData?.companyDetails?.DefferedDuration ?? 1,
      logo: null,
    },
    validationSchema: Yup.object({
      companyName: Yup.string().required("Company name is required"),
      defferedCut: Yup.number().min(0).required("Deferred cut is required"),
      yearlyLeaves: Yup.number().min(0).required("Yearly leaves are required"),
      DefferedDuration: Yup.number().min(1).required("Duration is required"),
    }),
    onSubmit: async (values) => {
      try {
        setFileLoader(true);
        let uploadedLogo = values.logo;

        if (values.logo) {
          if (companyData?.companyDetails?.companyLogo) {
            await deleteImage({
              url: DELETE_FILE,
              imgUrl: companyData?.companyDetails.companyLogo,
            });
          }

          const response = await uploadfile({
            file: values.logo,
            url: UPLOAD_FILE,
            userid: companyData?.companyDetails?._id || "admin",
          });
          uploadedLogo = response.data;
        }

        const payload = {
          screenName: "companyDetails",
          data: {
            companyName: values.companyName,
            defferedCut:values.defferedCut,
            yearlyLeaves:values.yearlyLeaves,
            DefferedDuration:values.DefferedDuration,
            companyLogo: uploadedLogo,
          },
        };

        await dispatch(updateCompany(payload));
        showSuccessToast("Company details saved successfully");

        dispatch(getCompany());

        formik.setFieldValue("logo", null);
        setLogoPreview(null);
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setFileLoader(false);
      }
    },
  });

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    formik.setFieldValue("logo", file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <CompanyDetailsScreen
      formik={formik}
      loading={updateLoader || fileLoader}
      values={formik.values}
      errors={formik.errors}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
      setFieldValue={formik.setFieldValue}
      logoPreview={logoPreview}
      companyData={companyData}
      handleLogoChange={handleLogoChange}
    />
  );
};

export default CompanyDetails;
