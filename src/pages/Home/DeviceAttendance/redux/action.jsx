// Device Attendance Actions

import { ADD_DEVICE_ATTENDANCE, GET_EMPLOYEE_ATTENDANCE, GET_MONTHLY_EMPLOYEE, GET_USER_BY_ATTENDANCE_ID, UPDATE_EMPLOYEE_ATTENDANCE } from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";


export const importDeviceAttendance = (credentials) => async (dispatch) => {
    dispatch(request({ type: "ADD_DEVICE_ATTENDANCE_REQUEST" }));
    try {
        const addDeviceAttendance = await postApi({ credentials, url: `${ADD_DEVICE_ATTENDANCE}` });

        dispatch(success({ type: "ADD_DEVICE_ATTENDANCE_SUCCESS", success: addDeviceAttendance }));
    } catch (error) {
        dispatch(
            failure({ type: "ADD_DEVICE_ATTENDANCE_FAILURE", error: handleError(error) })
        );
        throw handleError(error);
    }
};

export const getUserByAttendanceId = ({ id, month, year }) => async (dispatch) => {
    dispatch(request({ type: "GET_USER_BY_ATTENDANCE_ID_REQUEST" }));

    try {
        const userByAttendanceId = await getApi({
            url: `${GET_USER_BY_ATTENDANCE_ID}/${id}/${month}/${year}`,
        });

        dispatch(
            success({
                type: "GET_USER_BY_ATTENDANCE_ID_SUCCESS",
                success: userByAttendanceId,
            })
        );
    } catch (error) {
        dispatch(
            failure({
                type: "GET_USER_BY_ATTENDANCE_ID_FAILURE",
                error: handleError(error),
            })
        );
        throw handleError(error);
    }
};


export const getMonthlyEmployee = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GET_MONTHLY_EMPLOYEE_REQUEST" }));
    try {
        const monthlyEmployee = await postApi({ credentials, url: `${GET_MONTHLY_EMPLOYEE}` });
        dispatch(success({ type: "GET_MONTHLY_EMPLOYEE_SUCCESS", success: monthlyEmployee }));
    } catch (error) {
        dispatch(failure({ type: "GET_MONTHLY_EMPLOYEE_FAILURE", error: handleError(error) }));
        throw handleError(error);
    }
};

export const getEmployeeAttendance = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GET_EMPLOYEE_ATTENDANCE_REQUEST" }));
    try {
        const employeeAttendance = await postApi({ credentials, url: `${GET_EMPLOYEE_ATTENDANCE}` });
        dispatch(success({ type: "GET_EMPLOYEE_ATTENDANCE_SUCCESS", success: employeeAttendance }));
    } catch (error) {
        dispatch(failure({ type: "GET_EMPLOYEE_ATTENDANCE_FAILURE", error: handleError(error) }));
        throw handleError(error);
    }
};

export const updateEmployeeByAttendance = (credentials) => async (dispatch) => {
    dispatch(request({ type: "UPDATE_EMPLOYEE_ATTENDANCE_REQUEST" }));
    try {
        const updateEmployeeAttendance = await postApi({ credentials, url: `${UPDATE_EMPLOYEE_ATTENDANCE}` });
        dispatch(success({ type: "UPDATE_EMPLOYEE_ATTENDANCE_SUCCESS", success: updateEmployeeAttendance }));
    } catch (error) {
        dispatch(failure({ type: "UPDATE_EMPLOYEE_ATTENDANCE_FAILURE", error: handleError(error) }));
        throw handleError(error);
    }
};


export const setSelectedMonth = (month) => {
    localStorage.setItem("selectedMonth", JSON.stringify(month));
    sessionStorage.setItem("selectedMonth", JSON.stringify(month));

    return {
        type: "SET_SELECTED_MONTH",
        payload: month,
    };
};

export const setSelectedYear = (year) => {
    localStorage.setItem("selectedYear", JSON.stringify(year));
    sessionStorage.setItem("selectedYear", JSON.stringify(year));

    return {
        type: "SET_SELECTED_YEAR",
        payload: year,
    };
};


export const setDeviceAttendanceLogs = (logs) => ({
    type: "SET_DEVICE_ATTENDANCE_LOGS",
    payload: logs,
});

export const setGroupedUsers = (users) => ({
    type: "SET_GROUPED_USERS",
    payload: users,
});

export const setOverallSummary = (summary) => ({
    type: "SET_OVERALL_SUMMARY",
    payload: summary,
});

export const setSearchTermAction = (term) => ({
    type: "SET_SEARCH_TERM",
    payload: term,
});

export const clearDeviceAttendance = () => ({
    type: "CLEAR_DEVICE_ATTENDANCE",
});

export const updateUserAttendanceRow = (userId, month, rowId, updatedRow, monthlySummary) => ({
    type: "UPDATE_USER_ATTENDANCE_ROW",
    payload: { userId, month, rowId, updatedRow, monthlySummary },
});

export const updateUserAttendance = (userId, month, processedAttendanceData, monthlySummary) => ({
    type: "UPDATE_USER_ATTENDANCE",
    payload: { userId, month, processedAttendanceData, monthlySummary },
});


