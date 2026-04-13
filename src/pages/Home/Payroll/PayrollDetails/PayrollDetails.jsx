import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PayrollDetailsScreen from "../../../../components/screens/HomeScreens/PayrollScreen/PayrollDetailsScreen/PayrollDetailsScreen";
import { useParams } from "react-router-dom";
import { getPayrollById } from "../redux/action"; 
import { selectPayroll, selectPayrollLoader } from "../../../../selectors/selectors";

const PayrollDetails = () => {
  const dispatch = useDispatch();
  const loader = useSelector(selectPayrollLoader);
  const payroll = useSelector(selectPayroll);
  const { id  } = useParams();
 
  const payrollId = id;
  useEffect(() => {
    if (payrollId ) {
      dispatch(getPayrollById(payrollId));
    }
  }, [dispatch, payrollId ]);
  console.log("payroll",payroll)

  return (
    <PayrollDetailsScreen payroll={payroll?.data} loader={loader} />
  );
};

export default PayrollDetails;
