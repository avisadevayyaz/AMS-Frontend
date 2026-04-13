import DeviceAttendanceReportsDetails from "./pages/Home/DeviceAttendance/DeviceAttendanceReportsDetails/DeviceAttendanceReportsDetails";
import DeviceAttendanceSummary from "./pages/Home/DeviceAttendance/DeviceAttendanceSummary/DeviceAttendanceSummary";
import DeviceAttendanceDetails from "./pages/Home/DeviceAttendance/DeviceAttendanceDetails/DeviceAttendanceDetails";
import DeviceAttendanceReports from "./pages/Home/DeviceAttendance/DeviceAttendanceReports/DeviceAttendanceReports";
import NotificationSettings from "./pages/Home/Settings/SettingsCompany/NotificationSettings/NotificationSettings";
import ManageDepartments from "./pages/Home/DepartmentManagement/ManageDepartments/ManageDepartments";
import DepartmentDetails from "./pages/Home/DepartmentManagement/DepartmentDetails/DepartmentDetails";
import AttendacePolicy from "./pages/Home/Settings/SettingsCompany/AttendancePolicy/AttendacePolicy";
import IncrementDetails from "./pages/Home/Salary/Increment/IncrementDetails/IncrementDetails.jsx";
import SettingsRestrictions from "./pages/Home/Settings/SettingsRestrictions/SettingsRestrictions";
// import DeductionDetails from "./pages/Home/Salary/Deduction/DeductionDetails/DeductionDetails.jsx";
import SystemSettings from "./pages/Home/Settings/SettingsCompany/SystemSettings/SystemSettings";
import EmployeeInactive from "./pages/Home/EmployeeManagement/EmployeeInactive/EmployeeInactive";
import CompanyDetails from "./pages/Home/Settings/SettingsCompany/CompanyDetails/CompanyDetails";
import WorkingHours from "./pages/Home/Settings/SettingsCompany/WorkingHours/WorkingHours.jsx";
import EmployeeProfile from "./pages/Home/EmployeeManagement/EmployeeProfile/EmployeeProfile";
import DashboardEmployee from "./pages/Home/Dashboards/DashboardEmployee/DashboardEmployee";
import BonusPoolDetails from "./pages/Home/BonusPool/BonusPoolDetails/BonusPoolDetails.jsx";
import AttendanceReports from "./pages/Home/Attendance/AttendanceReports/AttendanceReports";
import ReportsAttendance from "./pages/Home/Reports/ReportsAttendance/ReportsAttendance";
import BonusPoolManage from "./pages/Home/BonusPool/BonusPoolManage/BonusPoolManage.jsx";
import LeavePolicy from "./pages/Home/Settings/SettingsCompany/LeavePolicy/LeavePolicy";
import ReportsEmployees from "./pages/Home/Reports/ReportsEmployees/ReportsEmployees";
import EmployeeList from "./pages/Home/EmployeeManagement/EmployeeList/EmployeeList";
import LoanPolicy from "./pages/Home/Settings/SettingsCompany/LoanPolicy/LoanPolicy";
import SettingsProfile from "./pages/Home/Settings/SettingsProfile/SettingsProfile";
import PayrollDetails from "./pages/Home/Payroll/PayrollDetails/PayrollDetails.jsx";
import DashboardAdmin from "./pages/Home/Dashboards/DashboardAdmin/DashboardAdmin";
import AttendanceMark from "./pages/Home/Attendance/AttendanceMark/AttendanceMark";
import AttendanceList from "./pages/Home/Attendance/AttendanceList/AttendanceList";
import EmployeeAdd from "./pages/Home/EmployeeManagement/EmployeeAdd/EmployeeAdd";
import HolidaysManage from "./pages/Home/Holidays/HolidaysManage/HolidaysManage";
import PaymentsManage from "./pages/Home/Payments/PaymentsManage/PaymentsManage";
import HolidayProfile from "./pages/Home/Holidays/HolidayProfile/HolidayProfile";
import PaymentsPlans from "./pages/Home/Payments/PaymentsPlans/PaymentsPlans";
import ReportsLeaves from "./pages/Home/Reports/ReportsLeaves/ReportsLeaves";
import LeavesHistory from "./pages/Home/Leaves/LeavesHistory/LeavesHistory";
import LeavesRequest from "./pages/Home/Leaves/LeavesRequest/LeavesRequest";
import DashboardHr from "./pages/Home/Dashboards/DashboardHr/DashboardHr";
import LeavesManage from "./pages/Home/Leaves/LeavesManage/LeavesManage";
import ManageSalary from "./pages/Home/Salary/ManageSalary/ManageSalary";
import CreateSalary from "./pages/Home/Salary/CreateSalary/CreateSalary";
import LoansRequest from "./pages/Home/Loans/LoansRequest/LoansRequest";
import HolidaysAdd from "./pages/Home/Holidays/HolidaysAdd/HolidaysAdd";
import LoansHistory from "./pages/Home/Loans/LoansHistory/LoansHistory";
import AuthLayout from "./components/common/Authorization/AuthLayout";
import LoansManage from "./pages/Home/Loans/LoansManage/LoansManage";
// import Deduction from "./pages/Home/Salary/Deduction/Deduction.jsx";
import ForgetPassword from "./pages/Forget_Password/ForgetPassword";
import Increment from "./pages/Home/Salary/Increment/Increment.jsx";
import ManagePayroll from "./pages/Home/Payroll/ManagePayroll.jsx";
import { Navigate, Route, Routes } from "react-router-dom";
import { selectRole } from "./selectors/selectors";
import { dashboardRoutes } from "./utils/utils";
import SingUp from "./pages/SingUp/SingUp";
import { useSelector } from "react-redux";
import Login from "./pages/Login/Login";
import Layout from "./pages/Layout";
import App from "./App";
import UpcomingHolidays from "./pages/Home/Holidays/UpcomingHolidays/UpcomingHolidays.jsx";
import BonusPoolHistory from "./pages/Home/BonusPool/BonusPoolHistory/BonusPoolHistory.jsx";
import BonusPoolHistoryDetails from "./pages/Home/BonusPool/BonusPoolHistoryDetails/BonusPoolHistoryDetails.jsx";

const AppRoutes = () => {
  const userRole = useSelector(selectRole);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to={
              !userRole || userRole === ""
                ? "/login"
                : dashboardRoutes[userRole]
            }
            replace
          />
        }
      />
      <Route path="/" element={<App />}>
        <Route
          element={
            <AuthLayout authentication={true}>
              <Layout />
            </AuthLayout>
          }
        >
          <Route
            path="dashboard/admin"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin"]}>
                <DashboardAdmin />
              </AuthLayout>
            }
          />
          <Route
            path="dashboard/hr"
            element={
              <AuthLayout authentication={true} allowedRoles={["hr"]}>
                <DashboardHr />
              </AuthLayout>
            }
          />
          <Route
            path="dashboard/employee"
            element={
              <AuthLayout authentication={true} allowedRoles={["employee"]}>
                <DashboardEmployee />
              </AuthLayout>
            }
          />

          <Route
            path="employees/list"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <EmployeeList />
              </AuthLayout>
            }
          />

          <Route
            path="employees/suspended"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <EmployeeInactive />
              </AuthLayout>
            }
          />

          <Route path="employee/profile/:id" element={<EmployeeProfile />} />
          <Route path="holiday/profile/:id" element={<HolidayProfile />} />

          <Route
            path="employees/add"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <EmployeeAdd />
              </AuthLayout>
            }
          />

          <Route
            path="departments/list"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <ManageDepartments />
              </AuthLayout>
            }
          />

          <Route
            path="departments/details/:id"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <DepartmentDetails />
              </AuthLayout>
            }
          />

          <Route
            path="/payroll/details/:id"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <PayrollDetails />
              </AuthLayout>
            }
          />

          <Route
            path="attendance/reports"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <AttendanceReports />
              </AuthLayout>
            }
          />
          <Route
            path="attendance/mark"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["hr", "employee"]}
              >
                <AttendanceMark />
              </AuthLayout>
            }
          />
          <Route
            path="attendance/list"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["hr", "employee"]}
              >
                <AttendanceList />
              </AuthLayout>
            }
          />

          <Route
            path="device/attendance/reports"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <DeviceAttendanceReports />
              </AuthLayout>
            }
          />

          <Route
            path="device/attendance/reports/details/:id"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <DeviceAttendanceReportsDetails />
              </AuthLayout>
            }
          />

          <Route
            path="device/attendance/summary"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <DeviceAttendanceSummary />
              </AuthLayout>
            }
          />

          <Route
            path="device/attendance/details/:id"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <DeviceAttendanceDetails />
              </AuthLayout>
            }
          />
          <Route
            path="device/attendance/details"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <DeviceAttendanceDetails />
              </AuthLayout>
            }
          />

          {/* <Route path="leaves/request" element={<LeavesRequest />} />
          <Route path="leaves/history" element={<LeavesHistory />} />
          <Route path="leaves/manage" element={<LeavesManage />} /> */}

          <Route
            path="leaves/request"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <LeavesRequest />
              </AuthLayout>
            }
          />

          <Route
            path="leaves/history"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <LeavesHistory />
              </AuthLayout>
            }
          />

          <Route
            path="leaves/manage"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <LeavesManage />
              </AuthLayout>
            }
          />

          <Route
            path="salary/create"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <CreateSalary />
              </AuthLayout>
            }
          />
          <Route
            path="salary/get"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <ManageSalary />
              </AuthLayout>
            }
          />
          <Route
            path="salary/increment"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin"]}>
                <Increment />
              </AuthLayout>
            }
          />

          <Route
            path="/increments/details"
            element={
              <AuthLayout authentication={true} allowedRoles={["employee"]}>
                <IncrementDetails />
              </AuthLayout>
            }
          />
          <Route
            path="/increments/details/:id"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <IncrementDetails />
              </AuthLayout>
            }
          />
          {/* <Route
            path="salary/deduction"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <Deduction/>
              </AuthLayout>
            }
          />
           <Route
            path="/deduction/details/:id"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <DeductionDetails/>
              </AuthLayout>
            }
          /> */}

          <Route
            path="bonus/manage"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <BonusPoolManage />
              </AuthLayout>
            }
          />
          <Route
            path="bonus/history"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <BonusPoolHistory />
              </AuthLayout>
            }
          />
           <Route
            path="bonus/history/details/:userId/:poolBonusId"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <BonusPoolHistoryDetails />
              </AuthLayout>
            }
          />

          <Route
            path="bonus/details"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["hr", "employee"]}
              >
                <BonusPoolDetails />
              </AuthLayout>
            }
          />

          <Route
            path="bonus/details/:id"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={[ "hr", "employee","admin"]}
              >
                <BonusPoolDetails />
              </AuthLayout>
            }
          />

          <Route
            path="loans/request"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <LoansRequest />
              </AuthLayout>
            }
          />
          <Route
            path="loans/history"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <LoansHistory />
              </AuthLayout>
            }
          />
          <Route
            path="loans/manage"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <LoansManage />
              </AuthLayout>
            }
          />

          <Route
            path="holidays/list"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <HolidaysManage />
              </AuthLayout>
            }
          />

          <Route
            path="upcoming-holidays/list"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr", "employee"]}>
                <UpcomingHolidays />
              </AuthLayout>
            }
          />
          <Route
            path="holidays/add"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <HolidaysAdd />
              </AuthLayout>
            }
          />

          <Route
            path="payments/manage"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <PaymentsManage />
              </AuthLayout>
            }
          />
          <Route
            path="payments/plans"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <PaymentsPlans />
              </AuthLayout>
            }
          />

          <Route
            path="reports/attendance"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <ReportsAttendance />
              </AuthLayout>
            }
          />
          <Route
            path="reports/employees"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <ReportsEmployees />
              </AuthLayout>
            }
          />
          <Route
            path="reports/leaves"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <ReportsLeaves />
              </AuthLayout>
            }
          />

          <Route
            path="settings/restrictions"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <SettingsRestrictions />
              </AuthLayout>
            }
          />
          <Route
            path="settings/company/company-details"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <CompanyDetails />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/working-hours"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <WorkingHours />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/leave-policy"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <LeavePolicy />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/attendance-policy"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <AttendacePolicy />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/loan-policy"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <LoanPolicy />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/notification-settings"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <NotificationSettings />
              </AuthLayout>
            }
          />

          <Route
            path="settings/company/system-settings"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <SystemSettings />
              </AuthLayout>
            }
          />

          <Route
            path="settings/profile"
            element={
              <AuthLayout
                authentication={true}
                allowedRoles={["admin", "hr", "employee"]}
              >
                <SettingsProfile />
              </AuthLayout>
            }
          />
          <Route
            path="payroll/manage"
            element={
              <AuthLayout authentication={true} allowedRoles={["admin", "hr"]}>
                <ManagePayroll />
              </AuthLayout>
            }
          />
        </Route>
        <Route
          path={`${import.meta.env.BASE_URL}/login`}
          element={
            <AuthLayout authentication={false}>
              <Login />
            </AuthLayout>
          }
        />
        <Route
          path={`${import.meta.env.BASE_URL}/forget-password`}
          element={
            <AuthLayout authentication={false}>
              <ForgetPassword />
            </AuthLayout>
          }
        />
        <Route
          path={`${import.meta.env.BASE_URL}/SignUp`}
          element={
            <AuthLayout authentication={false}>
              <SingUp />
            </AuthLayout>
          }
        />

        {/* Redirect old SingUp route to SignUp */}
        <Route
          path={`${import.meta.env.BASE_URL}/SingUp`}
          element={<Navigate to="/SignUp" replace />}
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
