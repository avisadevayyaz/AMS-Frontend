
const getStoredValue = (key) => {
  try {
    const sessionValue = sessionStorage.getItem(key);
    if (sessionValue) return JSON.parse(sessionValue);

    const localValue = localStorage.getItem(key);
    if (localValue) return JSON.parse(localValue);

    return null;
  } catch (error) {
    console.error("Storage parse error:", error);
    return null;
  }
};



const initialState = {
  lang: "en",
  dir: "ltr",
  dataThemeMode: "light",
  dataMenuStyles: "dark",
  dataNavLayout: "vertical",
  dataHeaderStyles: "light",
  dataVerticalStyle: "overlay",
  StylebodyBg: "107 64 64",
  StyleDarkBg: "93 50 50",
  toggled: "",
  dataNavStyle: "",
  horStyle: "",
  dataPageStyle: "regular",
  dataWidth: "fullwidth",
  dataMenuPosition: "fixed",
  dataHeaderPosition: "fixed",
  loader: "disable",
  iconOverlay: "",
  colorPrimaryRgb: "",
  bodyBg1: "",
  bodyBg2: "",
  darkBg: "",
  inputBorder: "",
  bgImg: "",
  iconText: "",
  body: {
    class: "",
  },
  authLoader: false,
  authStatus:
    !!JSON.parse(localStorage.getItem("admin")) ||
    !!JSON.parse(sessionStorage.getItem("admin")),
  admin:
    JSON.parse(localStorage.getItem("admin")) ||
    JSON.parse(sessionStorage.getItem("admin")) ||
    {},
  role:
    JSON.parse(localStorage.getItem("role")) ||
    JSON.parse(sessionStorage.getItem("role")) ||
    null,

  usersUpdateLoader: false,
  usersLoader: false,
  userLoader: false,
  users: {},
  user: {},
  addEmployeeLoader: false,
  addEmployee: {},
  departmentsLoader: false,
  departments: {},
  departmentLoader: false,
  department: {},
  updateDepartmentLoader: false,
  updateDepartments: {},
  deleteDepartmentLoader: false,
  deleteDepartment: {},
  addDeviceAttendanceLoader: false,
  addDeviceAttendance: {},
  getUserByAttendanceIdLoader: false,
  userByAttendanceId: {},
  deviceAttendance: {
    attendanceLogs: [],
    groupedUsers: [],
    overallSummary: null,
    searchTerm: "",
  },
  DepartmentDetailLoader: false,
  DepartmentDetail: {},
  HolidayDetailLoader: false,
  HolidayDetail: {},
  CreateHolidayDetailLoader: false,
  CreateHolidayDetail: {},
  deleteHolidayLoader: false,
  deleteHoliday: {},
  updateHolidayLoader: false,
  updateHoliday: {},
  specificHolidayLoader: false,
  speicficHoliday: {},
  montlyHolidayLoader: false,
  monthlyHoliday: {},
  markAttendance: {},
  markAttendanceLoader: false,
  userPunch: {},
  userPunchLoader: false,
  CreateLeaveDetailLoader: false,
  CreateLeaveDetail: {},
  GetLeaveDetailLoader: false,
  GetLeaveDetail: {},
  Leave: {},
  GetLeaveLoader: false,
  monthlyEmployeeLoader: false,
  monthlyEmployee: {},
  employeeAttendanceLoader: false,
  employeeAttendance: {},
  ApprovedAndRejectLoader: false,
  ApprovedAndRejectDetail: {},
  deleteLeaveLoader: false,
  deleteLeave: {},
  companyUpdateLoader: false,
  company: {},
  companyLoader: false,
  payrollLoader: false,
  payrollListLoader: false,
  payrollUpdateLoader: false,
  myPayrollLoader: false,

  payrollList: {},
  payroll: {},
  myPayrolls: {},
  createsalaryLoader: false,
  createsalarydetail: {},
  getallSalaryLoader: false,
  getAllSalaryDetail: {},
  increment: {},
  incrementLoader: false,
  updateSalaryLoader: false,
  updateSalary: {},
  incrementDetails: {},
  incrementDetailsLoader: false,
  GetAllAttendanceLoader: false,
  usersAllAttendance: {},
  getAllBonusPoolLoader: false,
  getAllBonusPool: {},
  getUserBonusPoolLoader: false,
  getUserBonusPool: {},
  generateBonusPool: {},
  generateBonusPoolLoader: false,
  getBonusPoolHistory: {},
  getBonusPoolHistoryLoader: false,
  updateBonusPool: {},
  updateBonusPoolLoader: false,
  bonusPoolHistoryDetail:{},
  bonusPoolHistoryDetailLoader:false,
  deduction: {},
  deductionLoader: false,
  deductionDetails: {},
  deductionDetailsLoader: false,
  UpdateEmployeeLoader: false,
  EmployeeUpdate: {},
  updateEmployeeAttendanceLoader: false,
  updateEmployeeAttendance: {},
  bulkEmployeeLoader: false,
  bulkEmployee: {},
  selectedMonth: getStoredValue("selectedMonth"),
  selectedYear: getStoredValue("selectedYear"),
  employeeSummaryLoader: false,
  employeeSummary: {}

};

export default function reducer(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case "ThemeChanger":
      state = payload;
      return state;

    case "LOGIN_REQUEST":
      return {
        ...state,
        authLoader: true,
      };
    case "LOGIN_SUCCESS":
      return {
        ...state,
        authLoader: false,
        authStatus: true,
        admin: payload,
        role: payload.role,
      };
    case "LOGIN_FAILURE":
      return {
        ...state,
        authLoader: false,
      };
    case "SINGUP_REQUEST":
      return {
        ...state,
        authLoader: true,
      };
    case "SINGUP_SUCCESS":
      return {
        ...state,
        authLoader: false,
        authStatus: true,
        admin: payload,
        role: payload.role,
      };
    case "SINGUP_FAILURE":
      return {
        ...state,
        authLoader: false,
      };

    case "LOGOUT":
      sessionStorage.removeItem("refreshToken");
      sessionStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("accessToken");
      sessionStorage.removeItem("admin");
      localStorage.removeItem("admin");
      sessionStorage.removeItem("role");
      localStorage.removeItem("role");
      return {
        ...state,
        admin: {},
        authStatus: false,
        role: "",
      };

    // Employees

    case "GET_ALL_USERS_REQUEST":
      return {
        ...state,
        usersLoader: true,
      };
    case "GET_ALL_USERS_SUCCESS":
      return {
        ...state,
        usersLoader: false,
        users: payload,
      };

    case "GET_ALL_USERS_FAILURE":
      return {
        ...state,
        usersLoader: false,
        users: {},
      };

    case "GET_SPECIFIC_USER_REQUEST":
      return {
        ...state,
        userLoader: true,
      };
    case "GET_SPECIFIC_USER_SUCCESS":
      return {
        ...state,
        userLoader: false,
        user: payload,
      };

    case "GET_SPECIFIC_USER_FAILURE":
      return {
        ...state,
        userLoader: false,
        user: {},
      };

    case "ADD_EMPLOYEE_REQUEST":
      return {
        ...state,
        addEmployeeLoader: true,
      };
    case "ADD_EMPLOYEE_SUCCESS":
      return {
        ...state,
        addEmployeeLoader: false,
        addEmployee: payload,
      };

    case "ADD_EMPLOYEE_FAILURE":
      return {
        ...state,
        addEmployeeLoader: false,
        addEmployee: {},
      };

    case "BULK_EMPLOYEE_REQUEST":
      return {
        ...state,
        bulkEmployeeLoader: true,
      };
    case "BULK_EMPLOYEE_SUCCESS":
      return {
        ...state,
        bulkEmployeeLoader: false,
        bulkEmployee: payload,
      };

    case "BULK_EMPLOYEE_FAILURE":
      return {
        ...state,
        bulkEmployeeLoader: false,
        bulkEmployee: {},
      };
    case "UPDATE_EMPLOYEE_REQUEST":
      return {
        ...state,
        UpdateEmployeeLoader: true,
      };
    case "UPDATE_EMPLOYEE_SUCCESS":
      return {
        ...state,
        UpdateEmployeeLoader: false,
        EmployeeUpdate: payload,
      };
    case "UPDATE_EMPLOYEE_FAILURE":
      return {
        ...state,
        UpdateEmployeeLoader: false,
      };

    case "UPDATE_USERS_REQUEST":
      return {
        ...state,
        usersUpdateLoader: true,
      };
    case "UPDATE_USERS_SUCCESS":
      return {
        ...state,
        usersUpdateLoader: false,
        users: payload,
      };
    case "UPDATE_USERS_FAILURE":
      return {
        ...state,
        usersUpdateLoader: false,
      };

    // Departments

    case "GET_ALL_DEPARTMENTS_REQUEST":
      return {
        ...state,
        departmentsLoader: true,
      };
    case "GET_ALL_DEPARTMENTS_SUCCESS":
      return {
        ...state,
        departmentsLoader: false,
        departments: payload,
      };
    case "GET_ALL_DEPARTMENTS_FAILURE":
      return {
        ...state,
        departmentsLoader: false,
        departments: {},
      };

    case "ADD_DEPARTMENT_REQUEST":
      return {
        ...state,
        departmentLoader: true,
      };
    case "ADD_DEPARTMENT_SUCCESS":
      return {
        ...state,
        departmentLoader: false,
        departments: payload,
      };
    case "ADD_DEPARTMENT_FAILURE":
      return {
        ...state,
        departmentLoader: false,
        department: {},
      };

    case "UPDATE_DEPARTMENT_REQUEST":
      return {
        ...state,
        updateDepartmentLoader: true,
      };
    case "UPDATE_DEPARTMENT_SUCCESS":
      return {
        ...state,
        updateDepartmentLoader: false,
        updateDepartments: payload,
      };
    case "UPDATE_DEPARTMENT_FAILURE":
      return {
        ...state,
        updateDepartmentLoader: false,
        updateDepartments: {},
      };

    case "DELETE_DEPARTMENT_REQUEST":
      return {
        ...state,
        deleteDepartmentLoader: true,
      };
    case "DELETE_DEPARTMENT_SUCCESS":
      return {
        ...state,
        deleteDepartmentLoader: false,
        deleteDepartment: payload,
      };
    case "DELETE_DEPARTMENT_FAILURE":
      return {
        ...state,
        deleteDepartmentLoader: false,
        deleteDepartment: {},
      };

    // Web Attendance

    case "MARK_ATTENDANCE_REQUEST":
      return {
        ...state,
        markAttendanceLoader: true,
      };
    case "MARK_ATTENDANCE_SUCCESS":
      return {
        ...state,
        markAttendanceLoader: false,
        markAttendance: payload,
      };
    case "MARK_ATTENDANCE_FAILURE":
      return {
        ...state,
        markAttendanceLoader: false,
        markAttendance: {},
      };

    case "GET_USER_PUNCH_REQUEST":
      return {
        ...state,
        userPunchLoader: true,
        userPunch: {
          status: "pending",
          requestedAttendanceId: payload,
          data: [],
          error: null,
        },
      };
    case "GET_USER_PUNCH_SUCCESS":
      return {
        ...state,
        userPunchLoader: false,
        userPunch: payload,
      };

    case "GET_USER_PUNCH_FAILURE":
      return {
        ...state,
        userPunchLoader: false,
        userPunch: {
          status: "error",
          requestedAttendanceId: payload,
          data: [],
          error: payload,
        },
      };
    case "GET_USER_PUNCH_FAILURE":
      return {
        ...state,
        userPunchLoader: false,
        userPunch: {},
      };

    case "GET_ALL_ATTENDANCE_REQUEST":
      return {
        ...state,
        GetAllAttendanceLoader: true,
      };
    case "GET_ALL_ATTENDANCE_SUCCESS":
      return {
        ...state,
        GetAllAttendanceLoader: false,
        usersAllAttendance: payload,
      };

    case "GET_ALL_ATTENDANCE_FAILURE":
      return {
        ...state,
        GetAllAttendanceLoader: false,
        usersAllAttendance: {},
      };

    // Device Attendance

    case "ADD_DEVICE_ATTENDANCE_REQUEST":
      return {
        ...state,
        addDeviceAttendanceLoader: true,
      };
    case "ADD_DEVICE_ATTENDANCE_SUCCESS":
      return {
        ...state,
        addDeviceAttendanceLoader: false,
        addDeviceAttendance: payload,
      };
    case "ADD_DEVICE_ATTENDANCE_FAILURE":
      return {
        ...state,
        addDeviceAttendanceLoader: false,
        addDeviceAttendance: {},
      };

    case "GET_USER_BY_ATTENDANCE_ID_REQUEST":
      return {
        ...state,
        getUserByAttendanceIdLoader: true,
      };
    case "GET_USER_BY_ATTENDANCE_ID_SUCCESS":
      return {
        ...state,
        getUserByAttendanceIdLoader: false,
        userByAttendanceId: payload,
      };
    case "GET_USER_BY_ATTENDANCE_ID_FAILURE":
      return {
        ...state,
        getUserByAttendanceIdLoader: false,
        getUserByAttendanceId: {},
      };

    case "GET_MONTHLY_EMPLOYEE_REQUEST":
      return {
        ...state,
        monthlyEmployeeLoader: true,
      };
    case "GET_MONTHLY_EMPLOYEE_SUCCESS":
      return {
        ...state,
        monthlyEmployeeLoader: false,
        monthlyEmployee: payload,
      };
    case "GET_MONTHLY_EMPLOYEE_FAILURE":
      return {
        ...state,
        monthlyEmployeeLoader: false,
        monthlyEmployee: {},
      };

    case "SET_SELECTED_MONTH":
      return { ...state, selectedMonth: action.payload };
    case "SET_SELECTED_YEAR":
      return { ...state, selectedYear: action.payload };
    case "GET_EMPLOYEE_ATTENDANCE_REQUEST":
      return {
        ...state,
        employeeAttendanceLoader: true,
      };
    case "GET_EMPLOYEE_ATTENDANCE_SUCCESS":
      return {
        ...state,
        employeeAttendanceLoader: false,
        employeeAttendance: payload,
      };
    case "GET_EMPLOYEE_ATTENDANCE_FAILURE":
      return {
        ...state,
        employeeAttendanceLoader: false,
        employeeAttendance: {},
      };

    case "UPDATE_EMPLOYEE_ATTENDANCE_REQUEST":
      return {
        ...state,
        updateEmployeeAttendanceLoader: true,
      };
    case "UPDATE_EMPLOYEE_ATTENDANCE_SUCCESS":
      return {
        ...state,
        updateEmployeeAttendanceLoader: false,
        updateEmployeeAttendance: payload,
      };
    case "UPDATE_EMPLOYEE_ATTENDANCE_FAILURE":
      return {
        ...state,
        updateEmployeeAttendanceLoader: false,
        updateEmployeeAttendance: {},
      };

    // Device Attendance Actions - Add this section

    case "SET_DEVICE_ATTENDANCE_LOGS":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          attendanceLogs: payload,
        },
      };

    case "SET_GROUPED_USERS":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          groupedUsers: payload,
        },
      };

    case "SET_OVERALL_SUMMARY":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          overallSummary: payload,
        },
      };

    case "SET_SEARCH_TERM":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          searchTerm: payload,
        },
      };

    case "CLEAR_DEVICE_ATTENDANCE":
      return {
        ...state,
        deviceAttendance: {
          attendanceLogs: [],
          groupedUsers: [],
          overallSummary: null,
          searchTerm: "",
        },
      };

    case "UPDATE_USER_ATTENDANCE":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          groupedUsers: state.deviceAttendance.groupedUsers.map((user) => {
            if (String(user.userId) === String(payload.userId)) {
              return {
                ...user,
                // Store monthly data separately, don't touch the overall summary
                monthlyData: {
                  ...(user.monthlyData || {}),
                  [payload.month]: {
                    processedAttendanceData: payload.processedAttendanceData,
                    monthlySummary: payload.monthlySummary,
                  },
                },
              };
            }
            return user;
          }),
        },
      };

    case "UPDATE_USER_ATTENDANCE_ROW":
      return {
        ...state,
        deviceAttendance: {
          ...state.deviceAttendance,
          groupedUsers: state.deviceAttendance.groupedUsers.map((user) => {
            if (String(user.userId) === String(payload.userId)) {
              const monthlyData = user.monthlyData || {};
              const existingProcessedData =
                monthlyData[payload.month]?.processedAttendanceData || [];
              const rowIndex = existingProcessedData.findIndex(
                (row) => String(row.id) === String(payload.rowId)
              );
              let updatedProcessedData;
              if (rowIndex !== -1) {
                updatedProcessedData = existingProcessedData.map((row, index) =>
                  index === rowIndex ? payload.updatedRow : row
                );
              } else {
                updatedProcessedData = [
                  ...existingProcessedData,
                  payload.updatedRow,
                ];
              }

              return {
                ...user,
                // Only update monthly data, preserve overall summary
                monthlyData: {
                  ...monthlyData,
                  [payload.month]: {
                    processedAttendanceData: updatedProcessedData,
                    monthlySummary: payload.monthlySummary,
                  },
                },
              };
            }
            return user;
          }),
        },
      };

    case "DRPARTMENT_BYID_REQUEST":
      return {
        ...state,
        DepartmentDetailLoader: true,
      };
    case "DRPARTMENT_BYID_SUCCESS":
      return {
        ...state,
        DepartmentDetailLoader: false,
        DepartmentDetail: payload,
      };
    case "DRPARTMENT_BYID_FAILURE":
      return {
        ...state,
        DepartmentDetailLoader: false,
        DepartmentDetail: {},
      };
    case "GET_ALL_HOLIDAY_REQUEST":
      return {
        ...state,
        HolidayDetailLoader: true,
      };
    case "GET_ALL_HOLIDAY_SUCCESS":
      return {
        ...state,
        HolidayDetailLoader: false,
        HolidayDetail: payload,
      };
    case "GET_ALL_HOLIDAY_FAILURE":
      return {
        ...state,
        HolidayDetailLoader: false,
        HolidayDetail: {},
      };
    case "CREATE_HOLIDAY_REQUEST":
      return {
        ...state,
        CreateHolidayDetailLoader: true,
      };
    case "CREATE_HOLIDAY_SUCCESS":
      return {
        ...state,
        CreateDetailLoader: false,
        CreateHolidayDetail: payload,
      };
    case "CREATE_HOLIDAY_FAILURE":
      return {
        ...state,
        CreateHolidayDetailLoader: false,
        CreateHolidayDetail: {},
      };
    case "DELETE_HOLIDAY_REQUEST":
      return {
        ...state,
        deleteHolidayLoader: true,
      };
    case "DELETE_HOLIDAY_SUCCESS":
      return {
        ...state,
        deleteHolidayLoader: false,
        deleteHoliday: payload,
      };
    case "DELETE_HOLIDAY_FAILURE":
      return {
        ...state,
        deleteHolidayLoader: false,
        deleteHoliday: {},
      };
    case "UPDATE_HOLIDAY_REQUEST":
      return {
        ...state,
        updateHolidayLoader: true,
      };
    case "UPDATE_HOLIDAY_SUCCESS":
      return {
        ...state,
        updateHolidayLoader: false,
        updateHoliday: payload,
      };
    case "UPDATE_HOLIDAY_FAILURE":
      return {
        ...state,
        specificHolidayLoader: false,
        updateHoliday: {},
      };
    case "GET_SPECIFIC_HOLIDAY_REQUEST":
      return {
        ...state,
        specificHolidayLoader: true,
      };
    case "GET_SPECIFIC_HOLIDAY_SUCCESS":
      return {
        ...state,
        specificHolidayLoader: false,
        speicficHoliday: payload,
      };
    case "GET_SPECIFIC_HOLIDAY_FAILURE":
      return {
        ...state,
        specificHolidayLoader: false,
        speicficHoliday: {},
      };

    case "GET_MONTHLY_HOLIDAYS_REQUEST":
      return {
        ...state,
        montlyHolidayLoader: true,
      };
    case "GET_MONTHLY_HOLIDAYS_SUCCESS":
      return {
        ...state,
        montlyHolidayLoader: false,
        monthlyHoliday: payload,
      };
    case "GET_MONTHLY_HOLIDAYS_FAILURE":
      return {
        ...state,
        montlyHolidayLoader: false,
        monthlyHoliday: {},
      };

    case "CREATE_LEAVE_REQUEST":
      return {
        ...state,
        CreateLeaveDetailLoader: true,
      };
    case "CREATE_LEAVE_SUCCESS":
      return {
        ...state,
        CreateLeaveDetailLoader: false,
        CreateLeaveDetail: payload,
      };
    case "CREATE_LEAVE_FAILURE":
      return {
        ...state,
        CreateLeaveDetailLoader: false,
        CreateLeaveDetail: {},
      };
    case "APPROVDdANDREJECT_LEAVE_REQUEST":
      return {
        ...state,
        ApprovedAndRejectLoader: true,
      };
    case "APPROVDdANDREJECT_LEAVE_SUCCESS":
      return {
        ...state,
        ApprovedAndRejectLoader: false,
        ApprovedAndRejectDetail: payload,
      };
    case "APPROVDdANDREJECT_LEAVE_FAILURE":
      return {
        ...state,
        ApprovedAndRejectLoader: false,
        ApprovedAndRejectDetail: {},
      };
    case "GET_ALL_LEAVE_REQUEST":
      return {
        ...state,
        GetLeaveDetailLoader: true,
      };
    case "GET_ALL_LEAVE_SUCCESS":
      return {
        ...state,
        GetLeaveDetailLoader: false,
        GetLeaveDetail: payload,
      };
    case "GET_ALL_LEAVE_FAILURE":
      return {
        ...state,
        GetLeaveDetailLoader: false,
        GetLeaveDetail: {},
      };

    case "GET_LEAVE_REQUEST":
      return {
        ...state,
        GetLeaveLoader: true,
      };
    case "GET_LEAVE_SUCCESS":
      return {
        ...state,
        GetLeaveLoader: false,
        Leave: payload,
      };
    case "GET_LEAVE_FAILURE":
      return {
        ...state,
        GetLeaveLoader: false,
      };

    case "DELETE_LEAVE_REQUEST":
      return {
        ...state,
        deleteLeaveLoader: true,
      };
    case "DELETE_LEAVE_SUCCESS":
      return {
        ...state,
        deleteLeaveLoader: false,
        deleteLeave: payload,
      };
    case "DELETE_LEAVE_FAILURE":
      return {
        ...state,
        deleteLeaveLoader: false,
        deleteLeave: {},
      };

    //company
    case "UPDATE_COMPANY_REQUEST":
      return {
        ...state,
        companyUpdateLoader: true,
      };
    case "UPDATE_COMPANY_SUCCESS":
      return {
        ...state,
        companyUpdateLoader: false,
        company: payload,
      };
    case "UPDATE_COMPANY_FAILURE":
      return {
        ...state,
        companyUpdateLoader: false,
      };

    case "GET_COMPANY_REQUEST":
      return {
        ...state,
        companyLoader: true,
      };
    case "GET_COMPANY_SUCCESS":
      return {
        ...state,
        companyLoader: false,
        company: payload,
      };
    case "GET_COMPANY_FAILURE":
      return {
        ...state,
        companyLoader: false,
      };

    case "GENERATE_PAYROLL_REQUEST":
      return {
        ...state,
        payrollLoader: true,
      };
    case "GENERATE_PAYROLL_SUCCESS":
      return {
        ...state,
        payrollLoader: false,
        payroll: payload,
      };
    case "GENERATE_PAYROLL_FAILURE":
      return {
        ...state,
        payrollLoader: false,
      };

    case "GET_ALL_PAYROLLS_REQUEST":
      return {
        ...state,
        payrollListLoader: true,
      };
    case "GET_ALL_PAYROLLS_SUCCESS":
      return {
        ...state,
        payrollListLoader: false,
        payrollList: payload,
      };
    case "GET_ALL_PAYROLLS_FAILURE":
      return {
        ...state,
        payrollListLoader: false,
      };

    case "GET_PAYROLL_BY_ID_REQUEST":
      return {
        ...state,
        payrollLoader: true,
      };
    case "GET_PAYROLL_BY_ID_SUCCESS":
      return {
        ...state,
        payrollLoader: false,
        payroll: payload,
      };
    case "GET_PAYROLL_BY_ID_FAILURE":
      return {
        ...state,
        payrollLoader: false,
      };

    case "UPDATE_PAYROLL_REQUEST":
      return {
        ...state,
        payrollUpdateLoader: true,
      };
    case "UPDATE_PAYROLL_SUCCESS":
      return {
        ...state,
        payrollUpdateLoader: false,
        payroll: payload,
      };
    case "UPDATE_PAYROLL_FAILURE":
      return {
        ...state,
        payrollUpdateLoader: false,
      };

    case "DELETE_PAYROLL_REQUEST":
      return {
        ...state,
        payrollLoader: true,
      };
    case "DELETE_PAYROLL_SUCCESS":
      return {
        ...state,
        payrollLoader: false,
        payrollList: payload,
      };
    case "DELETE_PAYROLL_FAILURE":
      return {
        ...state,
        payrollLoader: false,
      };

    case "GET_MY_PAYROLLS_REQUEST":
      return {
        ...state,
        myPayrollLoader: true,
      };
    case "GET_MY_PAYROLLS_SUCCESS":
      return {
        ...state,
        myPayrollLoader: false,
        myPayrolls: payload,
      };
    case "GET_MY_PAYROLLS_FAILURE":
      return {
        ...state,
        myPayrollLoader: false,
      };
    case "CREATE_SALARY_REQUEST":
      return {
        ...state,
        createsalaryLoader: true,
      };
    case "CREATE_SALARY_SUCCESS":
      return {
        ...state,
        createsalaryLoader: false,
        createsalarydetail: payload,
      };
    case "CREATE_SALARY_FAILURE":
      return {
        ...state,
        createsalaryLoader: false,
        createsalarydetail: {},
      };

    case "GET_ALL_SALARY_REQUEST":
      return {
        ...state,
        getallSalaryLoader: true,
      };
    case "GET_ALL_SALARY_SUCCESS":
      return {
        ...state,
        getallSalaryLoader: false,
        getAllSalaryDetail: payload,
      };
    case "GET_ALL_SALARY_FAILURE":
      return {
        ...state,
        getallSalaryLoader: false,
      };

    case "CREATE_INCREMENT_SALARY_REQUEST":
      return {
        ...state,
        incrementLoader: true,
      };
    case "CREATE_INCREMENT_SALARY_SUCCESS":
      return {
        ...state,
        incrementLoader: false,
        increment: payload,
      };
    case "CREATE_INCREMENT_SALARY_FAILURE":
      return {
        ...state,
        incrementLoader: false,
      };
    case "GET_INCREMENT_BY_ID_REQUEST":
      return {
        ...state,
        incrementDetailsLoader: true,
      };
    case "GET_INCREMENT_BY_ID_SUCCESS":
      return {
        ...state,
        incrementDetailsLoader: false,
        incrementDetails: payload,
      };
    case "GET_INCREMENT_BY_ID_FAILURE":
      return {
        ...state,
        incrementDetailsLoader: false,
      };
    case "GET_ALL_INCREMENT_REQUEST":
      return {
        ...state,
        incrementLoader: true,
      };
    case "GET_ALL_INCREMENT_SUCCESS":
      return {
        ...state,
        incrementLoader: false,
        increment: payload,
      };
    case "GET_ALL_INCREMENT_FAILURE":
      return {
        ...state,
        incrementLoader: false,
      };
    case "UPDATE_SALARY_REQUEST":
      return {
        ...state,
        updateSalaryLoader: true,
      };
    case "UPDATE_SALARY_SUCCESS":
      return {
        ...state,
        updateSalaryLoader: false,
        updateSalary: payload,
      };
    case "UPDATE_SALARY_FAILURE":
      return {
        ...state,
        updateSalaryLoader: false,
        updateSalary: {},
      };

    case "GET_DEDUCTION_BY_ID_REQUEST":
      return {
        ...state,
        deductionDetailsLoader: true,
      };
    case "GET_DEDUCTION_BY_ID_SUCCESS":
      return {
        ...state,
        deductionDetailsLoader: false,
        deductionDetails: payload,
      };
    case "GET_DEDUCTION_BY_ID_FAILURE":
      return {
        ...state,
        deductionDetailsLoader: false,
      };
    case "GET_ALL_DEDUCTION_REQUEST":
      return {
        ...state,
        deductionLoader: true,
      };
    case "GET_ALL_DEDUCTION_SUCCESS":
      return {
        ...state,
        deductionLoader: false,
        deduction: payload,
      };
    case "GET_ALL_DEDUCTION_FAILURE":
      return {
        ...state,
        deductionLoader: false,
      };

    // Bonus Pool
    case "GET_ALL_BONUS_POOL_REQUEST":
      return {
        ...state,
        getAllBonusPoolLoader: true,
      };
    case "GET_ALL_BONUS_POOL_SUCCESS":
      return {
        ...state,
        getAllBonusPoolLoader: false,
        getAllBonusPool: payload,
      };
    case "GET_ALL_BONUS_POOL_FAILURE":
      return {
        ...state,
        getAllBonusPoolLoader: false,
      };

    case "GET_USER_BONUS_POOL_REQUEST":
      return {
        ...state,
        getUserBonusPoolLoader: true,
      };
    case "GET_USER_BONUS_POOL_SUCCESS":
      return {
        ...state,
        getUserBonusPoolLoader: false,
        getUserBonusPool: payload,
      };
    case "GET_USER_BONUS_POOL_FAILURE":
      return {
        ...state,
        getUserBonusPoolLoader: false,
      };

    case "GENERATE_BONUS_POOL_REQUEST":
      return {
        ...state,
        generateBonusPoolLoader: true,
      };
    case "GENERATE_BONUS_POOL_SUCCESS":
      return {
        ...state,
        generateBonusPoolLoader: false,
        generateBonusPool: payload,
      };
    case "GENERATE_BONUS_POOL_FAILURE":
      return {
        ...state,
        generateBonusPoolLoader: false,
      };

    case "GET_BONUS_POOL_HISTORY_REQUEST":
      return {
        ...state,
        getBonusPoolHistoryLoader: true,
      };
    case "GET_BONUS_POOL_HISTORY_SUCCESS":
      return {
        ...state,
        getBonusPoolHistoryLoader: false,
        getBonusPoolHistory: payload,
      };
    case "GET_BONUS_POOL_HISTORY_FAILURE":
      return {
        ...state,
        getBonusPoolHistoryLoader: false,
      };
    case "UPDATE_BONUS_POOL_STATUS_REQUEST":
      return {
        ...state,
        updateBonusPoolLoader: true,
      };
    case "UPDATE_BONUS_POOL_STATUS_SUCCESS":
      return {
        ...state,
        updateBonusPoolLoader: false,
        updateBonusPool: payload,
      };
    case "UPDATE_BONUS_POOL_STATUS_FAILURE":
      return {
        ...state,
        updateBonusPoolLoader: false,
      };

      case "GET_BONUS_POOL_HISTORY_DETAILS_REQUEST":
      return {
        ...state,
        bonusPoolHistoryDetailLoader: true,
      };
    case "GET_BONUS_POOL_HISTORY_DETAILS_SUCCESS":
      return {
        ...state,
        bonusPoolHistoryDetailLoader: false,
        bonusPoolHistoryDetail: payload,
      };
    case "GET_BONUS_POOL_HISTORY_DETAILS_FAILURE":
      return {
        ...state,
        bonusPoolHistoryDetailLoader: false,
      };

    //dashboard
    case "GET_EMPLOYEE_SUMMARY_REQUEST":
      return {
        ...state,
        employeeSummaryLoader: true,
      };
    case "GET_EMPLOYEE_SUMMARY_SUCCESS":
      return {
        ...state,
        employeeSummaryLoader: false,
        employeeSummary: payload,
      };
    case "GET_EMPLOYEE_SUMMARY_FAILURE":
      return {
        ...state,
        employeeSummaryLoader: false,
      };





    default:
      return state;
  }
}
