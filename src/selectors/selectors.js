// ! auth
export const selectAuthLoader = (state) => state.authLoader;
export const selectAuthStatus = (state) => state.authStatus;
export const selectAdmin = (state) => state.admin;
export const selectRole = (state) => state.role;

// employees 

export const selectUsersUpdateLoader = (state) => state.usersUpdateLoader;
export const selectAddEmployeeLoader = (state) => state.addEmployeeLoader;
export const selectEmployeeUpdateLoader = (state) => state.UpdateEmployeeLoader;
export const selectUpdateEmployeeLoader = (state) => state.EmployeeUpdate;
export const selectUsersLoader = (state) => state.usersLoader;
export const selectAddEmployee = (state) => state.addEmployee;
export const selectUserLoader = (state) => state.userLoader;
export const selectUsers = (state) => state.users;
export const selectUser = (state) => state.user;
export const selectBulkEmployeeLoader = (state) => state.bulkEmployeeLoader;
export const selectBulkEmployee = (state) => state.bulkEmployee;


// Departments 

export const selectUpdateDepartmentLoader = (state) => state.updateDepartmentLoader;
export const selectDeleteDepartmentLoader = (state) => state.deleteDepartmentLoader;
export const selectDepartmentsLoader = (state) => state.departmentsLoader;
export const selectUpdateDepartments = (state) => state.updateDepartments;
export const selectDepartmentLoader = (state) => state.departmentLoader;
export const selectDeleteDepartment = (state) => state.deleteDepartment;
export const selectDepartments = (state) => state.departments;
export const selectDepartment = (state) => state.department;


// Attendance Summary 

export const selectAttendanceLogs = (state) => state.deviceAttendance.attendanceLogs;
export const selectOverallSummary = (state) => state.deviceAttendance.overallSummary;
export const selectGroupedUsers = (state) => state.deviceAttendance.groupedUsers;
export const selectSearchTerm = (state) => state.deviceAttendance.searchTerm;

// Device Attendance Added 

export const selectAddDeviceAttendanceLoader = (state) => state.addDeviceAttendanceLoader;
export const selectAddDeviceAttendance = (state) => state.addDeviceAttendance;
export const selectGetUserByAttendanceIdLoader = (state) => state.getUserByAttendanceIdLoader;
export const selectGetUserByAttendanceId = (state) => state.userByAttendanceId;
export const selectMonthlyEmployeeLoader = (state) => state.monthlyEmployeeLoader;
export const selectMonthlyEmployee = (state) => state.monthlyEmployee;
export const selectEmployeeAttendanceLoader = (state) => state.employeeAttendanceLoader;
export const selectEmployeeAttendance = (state) => state.employeeAttendance;
export const selectUpdateEmployeeAttendanceLoader = (state) => state.updateEmployeeAttendanceLoader;
export const selectUpdateEmployeeAttendance = (state) => state.updateEmployeeAttendance;
export const selectSelectedMonth = (state) => state.selectedMonth;
export const selectSelectedYear = (state) => state.selectedYear;
// Web Attendance 

export const selectMarkAttendanceLoader = (state) => state.markAttendanceLoader;
export const selectMarkAttendance = (state) => state.markAttendance;

export const selectUserPunchLoader = (state) => state.userPunchLoader;
export const selectUserPunch = (state) => state.userPunch;
export const selectGetAllAttendanceLoader = (state) => state.GetAllAttendanceLoader;
export const selectGetAllAttendance = (state) => state.usersAllAttendance;

// DetailDepartment
export const selectDepartmentDetailLoader = (state) => state.DepartmentDetailLoader;
export const selectDepartmentDetail = (state) => state.DepartmentDetail;
// Holiday 
export const selectHolidayDetailLoader = (state) => state.HolidayDetailLoader;
export const selectHolidayDetail = (state) => state.HolidayDetail;
export const selectCreateHolidayDetailLoader = (state) => state.CreateHolidayDetailLoader;
export const selectCreateHolidayDetail = (state) => state.CreateHolidayDetail;
export const selectDeleteHolidayDetailLoader = (state) => state.deleteHolidayLoader;
export const selectDeleteHolidayDetail = (state) => state.deleteHoliday;
export const selectUpdateHolidayDetailLoader = (state) => state.updateHolidayLoader;
export const selectUpdateHolidayDetail = (state) => state.updateHoliday;
export const selectSpecificHolidayDetailLoader = (state) => state.specificHolidayLoader;
export const selectSpecificHolidayDetail = (state) => state.speicficHoliday;
export const selectMonthlyHolidayDetailLoader = (state) => state.montlyHolidayLoader;
export const selectMonthlyHolidayDetail = (state) => state.monthlyHoliday;
// Leaves
export const selectCreateLeaveLoader = (state) => state.CreateLeaveDetailLoader;
export const selectCreateLeaveDetail = (state) => state.CreateLeaveDetail;
export const selectGetLeaveDetailLoader = (state) => state.GetLeaveDetailLoader;
export const selectGetLeaveDetail = (state) => state.GetLeaveDetail;
export const selectApprovedAndRejectLoader = (state) => state.ApprovedAndRejectLoader;
export const selectApprovedAndRejectDetail = (state) => state.ApprovedAndRejectDetail;
export const selectdeleteLeaveLoader = (state) => state.deleteLeaveLoader;
export const selectDeleteLeave = (state) => state.deleteLeave;
export const selectGetLeaveLoader = (state) => state.GetLeaveLoader;
export const selectLeave = (state) => state.Leave;
//company
export const selectCompanyUpdateLoader = (state) => state.companyUpdateLoader;
export const selectCompany = (state) => state.company;
export const selectCompanyLoader = (state) => state.companyLoader;

//payroll

export const selectPayrollLoader = (state) => state.payrollLoader;
export const selectPayrollListLoader = (state) => state.payrollListLoader;
export const selectPayrollUpdateLoader = (state) => state.payrollUpdateLoader;
export const selectMyPayrollLoader = (state) => state.myPayrollLoader;

export const selectPayroll = (state) => state.payroll;
export const selectPayrollList = (state) => state.payrollList;
export const selectMyPayrolls = (state) => state.myPayrolls;
// Salary
export const selectCreateSalaryLoader = (state) => state.createsalaryLoader;
export const selectCreateSalaryDetail = (state) => state.createsalarydetail;
export const selectGetAllSalaryLoader = (state) => state.getallSalaryLoader;
export const selectGetAllSalaryDetail = (state) => state.getAllSalaryDetail;
export const selectIncrement = (state) => state.increment;
export const selectIncrementLoader = (state) => state.incrementLoader;
export const selectUpdateSalaryLoader = (state) => state.updateSalaryLoader;
export const selectUpdateSalary = (state) => state.updateSalary;
export const selectincrementDetails = (state) => state.incrementDetails;
export const selectincrementDetailsLoader = (state) => state.incrementDetailsLoader;
export const selectdeduction = (state) => state.deduction;
export const selectdeductionLoader = (state) => state.deductionLoader;
export const selectdeductionDetails = (state) => state.deductionDetails;
export const selectdeductionDetailsLoader = (state) => state.deductionDetailsLoader;

// Bonus Pool 
export const selectGetAllBonusPoolLoader = (state) => state.getAllBonusPoolLoader;
export const selectGetAllBonusPool = (state) => state.getAllBonusPool;
export const selectGetUserBonusPoolLoader = (state) => state.getUserBonusPoolLoader;
export const selectGetUserBonusPool = (state) => state.getUserBonusPool;
export const selectGenerateBonusPool = (state) => state.generateBonusPool;
export const selectGenerateBonusPoolLoader = (state) => state.generateBonusPoolLoader;
export const selectGetBonusPoolHistoryLoader = (state) => state.getBonusPoolHistoryLoader;
export const selectGetBonusPoolHistory = (state) => state.getBonusPoolHistory;
export const selectUpdateBonusPool = (state) => state.updateBonusPool;
export const selectUpdateBonusPoolLoader = (state) => state.updateBonusPoolLoader;
export const selectBonusPoolHistoryDetail = (state) => state.bonusPoolHistoryDetail;
export const selectBonusPoolHistoryDetailLoader = (state) => state.bonusPoolHistoryDetailLoader;




//dashboard

export const selectEmployeeSummaryLoader = (state) => state.employeeSummaryLoader;
export const selectEmployeeSummary = (state) => state.employeeSummary;
