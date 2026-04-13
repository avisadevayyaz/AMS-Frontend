import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getCompany, updateCompany } from "../../redux/action";
import { selectCompany, selectCompanyUpdateLoader } from "../../../../../selectors/selectors";
import { showSuccessToast, showErrorToast } from "../../../../../utils/toastUtils";
import LoanPolicyScreen from "../../../../../components/screens/HomeScreens/SettingScreen/SettingsCompanyScreen/LoanPolicy/LoanPolicyScreen";

const LoanPolicy = () => {
  const dispatch = useDispatch();
  const companyState = useSelector(selectCompany);
  const updateLoader = useSelector(selectCompanyUpdateLoader);
  const companyData = companyState?.data || null;

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(getCompany());
  }, [dispatch]);

  const loanPolicy = companyData?.loanPolicy || {};

  const initialValues = {
    maxLoanAmount: loanPolicy.maxLoanAmount || "",
    maxRepaymentPeriod: loanPolicy.maxRepaymentPeriod || "",
    interestRate: loanPolicy.interestRate || "",
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema: Yup.object({
      maxLoanAmount: Yup.number().required("Max loan amount is required"),
      maxRepaymentPeriod: Yup.number().required("Max repayment period is required"),
      interestRate: Yup.number().required("Interest rate is required"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);
        const payload = {
          screenName: "loanPolicy",
          data: {
            maxLoanAmount: Number(values.maxLoanAmount),
            maxRepaymentPeriod: Number(values.maxRepaymentPeriod),
            interestRate: Number(values.interestRate),
          },
        };
        await dispatch(updateCompany(payload));
        showSuccessToast("Loan policy updated successfully");
        dispatch(getCompany());
      } catch (error) {
        showErrorToast(error?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <LoanPolicyScreen
      formik={formik}
      loading={loading || updateLoader}
      values={formik.values}
      errors={formik.errors}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handleBlur={formik.handleBlur}
    />
  );
};

export default LoanPolicy;
