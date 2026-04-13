import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardEmployeeScreen from "../../../../components/screens/HomeScreens/DashboardScreens/DashboardEmployeeScreen/DashboardEmployeeScreen";
import { selectAdmin, selectEmployeeSummary, selectEmployeeSummaryLoader, selectUser } from "../../../../selectors/selectors";
import { getEmployeeSummary } from "../redux/action";


const DashboardEmployee = () => {
  const dispatch = useDispatch();

  const dashboardData = useSelector(selectEmployeeSummary);
  const dashboardLoader = useSelector(selectEmployeeSummaryLoader);

  const storeUser = useSelector(selectAdmin) || useSelector(selectUser);
console.log("dashboardData", dashboardData);
  const [selectedMonth, setSelectedMonth] = useState(10);
  const [selectedYear, setSelectedYear] = useState(2025);

  useEffect(() => {
    if (!storeUser?._id) return;

    const payload = {
      month: selectedMonth,
      year: selectedYear,
      userId: storeUser._id,
    };

    dispatch(getEmployeeSummary(payload));
  }, [dispatch, selectedMonth, selectedYear]);

  return (
    <DashboardEmployeeScreen
      dashboardData={dashboardData}
      dashboardLoader={dashboardLoader}
      selectedMonth={selectedMonth}
      setSelectedMonth={setSelectedMonth}
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
    />
  );
};

export default DashboardEmployee;
