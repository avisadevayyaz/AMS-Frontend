// const baseUrl = "http://192.168.100.8:3000";
// const baseUrl = "http://192.168.1.11:3000";
// const baseUrl = "http://192.168.18.153:3000";
const baseUrl = "http://192.168.18.60:3001";
// const baseUrl = "http://192.168.100.12:3001";
// export const baseUrl = "https://worldtone-server-dev.up.railway.app";

// const baseUrl = `${import.meta.env.VITE_END_POINT}`;
// Setup
export const SETUP = `${baseUrl}/auth/api/user_exists`;
//! auth
export const UPDATE_PASSWORD = `${baseUrl}/auth/api/update_password`;
export const UPDATE_USER = `${baseUrl}/auth/api/update_user`;
export const VERIFY_OTP = `${baseUrl}/auth/api/verify_otp`;
export const SEND_OTP = `${baseUrl}/auth/api/send_otp`;
export const LOGIN = `${baseUrl}/auth/api/login`;
export const SINGUP = `${baseUrl}/auth/api/signup`;
export const GET_ALL_USERS = `${baseUrl}/auth/api/get_all_users`;
export const GET_SPECIFIC_USER = `${baseUrl}/auth/api/get_user`;
export const ADD_EMPLOYEE = `${baseUrl}/auth/api/add-employee`;
export const BULK_EMPLOYEE = `${baseUrl}/auth/api/update_remote_bulk_status`;

// Departments
export const UPDAT_EMPLOYEE = `${baseUrl}/auth/api/update_user`;
export const GET_ALL_DEPARTMENTS = `${baseUrl}/department/api/get_all`;
export const UPDATE_DEPARTMENT = `${baseUrl}/department/api/update`;
export const DELETE_DEPARTMENT = `${baseUrl}/department/api/delete`;
export const ADD_DEPARTMENT = `${baseUrl}/department/api/create`;
export const GET_DEPARTMENT_DETAILS = `${baseUrl}/department/api/get`;
// Holiday mange
export const GET_HOLIDAY_DETAILS = `${baseUrl}/holiday/api/get_all`;
export const CREATE_HOLIDAY = `${baseUrl}/holiday/api/create`;
export const DELETE_HOLIDAY = `${baseUrl}/holiday/api/delete`;
export const UPDATE_HOLIDAY = `${baseUrl}/holiday/api/update`;
export const GET_SPECIFICE_HOLIDAY = `${baseUrl}/holiday/api/get_by_id`;
export const GET_MONTHLY_HOLIDAYS = `${baseUrl}/holiday/api/get_Holidays_ByMonth`;

// Device Attendance
export const ADD_DEVICE_ATTENDANCE = `${baseUrl}/attendance/api/import_file`;
export const GET_USER_BY_ATTENDANCE_ID = `${baseUrl}/attendance/api/attendance_id`;
export const GET_MONTHLY_EMPLOYEE = `${baseUrl}/attendance/api/get_monthly_employee`;
export const GET_EMPLOYEE_ATTENDANCE = `${baseUrl}/attendance/api/get_user_attendance`;
export const UPDATE_EMPLOYEE_ATTENDANCE = `${baseUrl}/attendance/api/update`;

// Web Attendance
export const MARK_ATTENDANCE = `${baseUrl}/attendance/api/mark_attendance`;
export const GET_USER_PUNCH = `${baseUrl}/attendance/api/get_user_punch`;
export const GET_USER_ATTENDANCE = `${baseUrl}/attendance/api/get_user_attendance`;

// Leave
export const GET_LEAVE_DETAILS = `${baseUrl}/leave/api/get_all_user_leave`;
export const CREATE_LEAVE = `${baseUrl}/leave/api/apply_leave`;
export const FILES_UPLOAD =
  "https://veedo.altervista.org/wp-content/media/vin/upload.php";
export const APPROVEANDREJECT_LEAVE = `${baseUrl}/leave/api/review_leave`;
export const DELETE_LEAVE = `${baseUrl}/leave/api/delete_leave`;
export const GET_LEAVE = `${baseUrl}/leave/api/get_user_leave`;

//company

export const UPDATE_COMPANY = `${baseUrl}/company/api/update_commanySettings`;
export const GET_COMPANY = `${baseUrl}/company/api/get_company_settings`;

//s3 bucket
export const UPLOAD_FILE = `${baseUrl}/s3/api/upload_file`;
export const DELETE_FILE = `${baseUrl}/s3/api/delete_file`;

//payroll

export const GENERATE_PAYROLL = `${baseUrl}/payroll/api/generate`;
export const GET_ALL_PAYROLLS = `${baseUrl}/payroll/api/get_all`;
export const GET_PAYROLL_BY_ID = `${baseUrl}/payroll/api/get_by_id`;
export const UPDATE_PAYROLL = `${baseUrl}/payroll/api/update`;
export const DELETE_PAYROLL = `${baseUrl}/payroll/api/delete`;
export const GET_MY_PAYROLLS = `${baseUrl}/payroll/api/get/my_payroll`;

// Salary
export const CREATE_SALARY = `${baseUrl}/salary/api/add_salary`;
export const GET_ALL_SALARY = `${baseUrl}/salary/api/get_all_salaries`;
export const CREATE_INCREMENT_SALARY = `${baseUrl}/increment/api/create_increment`;
export const GET_INCREMENT_BY_ID = `${baseUrl}/increment/api/get_increment`;
export const GET_ALL_INCREMENT = `${baseUrl}/increment/api/get_all_increments`;
export const UPDATE_SALARY = `${baseUrl}/salary/api/update_user_salary`;
export const GET_DEDUCTION_BY_ID = `${baseUrl}/deffered/api/get_my_deffered_record`;
export const GET_ALL_DEDUCTION = `${baseUrl}/deffered/api/get_all_deffered_record`;
// Bonus Pool

export const GET_USER_BONUS_POOL = `${baseUrl}/bonus/api/get_user_pool_bonus_details`;
export const GET_ALL_BONUS_POOL = `${baseUrl}/bonus/api/get_pool_bonus_details`;
export const GENERATE_BONUS_POOL = `${baseUrl}/bonus/api/generate_poolBonus`;
export const GET_BONUS_POOL_HISTORY = `${baseUrl}/bonus/api/get_poolBonus_history`;
export const UPDATE_BONUS_POOL_STATUS = `${baseUrl}/bonus/api/update_status`;
export const GET_BONUS_POOL_HISTORY_DETAILS = `${baseUrl}/bonus/api/get_poolBonus_history_details`;


//DASHBOARD SUMMARY

export const GET_EMPLOYEE_SUMMARY=`${baseUrl}/dashboard/api/get_employee_summary`
export const GET_ATTANDANCE_SUMMARY=`${baseUrl}/dashboard/api/get_monthly_attendance_summary`

