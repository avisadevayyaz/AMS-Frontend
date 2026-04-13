import { failure, request, success } from "../../../../redux/builder";
import {
  GENERATE_PAYROLL,
  GET_ALL_PAYROLLS,
  GET_PAYROLL_BY_ID,
  UPDATE_PAYROLL,
  DELETE_PAYROLL,
  GET_MY_PAYROLLS,
} from "../../../../routes/routes";

import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";


export const generatePayroll = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GENERATE_PAYROLL_REQUEST" }));
  try {
    const payroll = await postApi({
      url: `${GENERATE_PAYROLL}`,
      credentials,
    });

    dispatch(success({ type: "GENERATE_PAYROLL_SUCCESS", success: payroll }));
    return payroll;
  } catch (error) {
    dispatch(
      failure({
        type: "GENERATE_PAYROLL_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const getAllPayrolls = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_PAYROLLS_REQUEST" }));
  try {
    const payrollList = await postApi({
      url: `${GET_ALL_PAYROLLS}`,
      credentials,
    });

    dispatch(success({ type: "GET_ALL_PAYROLLS_SUCCESS", success: payrollList }));
    return payrollList;
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_PAYROLLS_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const getPayrollById = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_PAYROLL_BY_ID_REQUEST" }));
  try {
    const payroll = await getApi({
      url: `${GET_PAYROLL_BY_ID}/${credentials}`,
    });

    dispatch(success({ type: "GET_PAYROLL_BY_ID_SUCCESS", success: payroll }));
    return payroll;
  } catch (error) {
    dispatch(
      failure({
        type: "GET_PAYROLL_BY_ID_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const updatePayroll = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_PAYROLL_REQUEST" }));
  try {
    const payroll = await postApi({
      url: `${UPDATE_PAYROLL}`,
      credentials,
    });

    dispatch(success({ type: "UPDATE_PAYROLL_SUCCESS", success: payroll }));
    return payroll;
  } catch (error) {
    dispatch(
      failure({
        type: "UPDATE_PAYROLL_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const deletePayroll = (credentials) => async (dispatch) => {
  dispatch(request({ type: "DELETE_PAYROLL_REQUEST" }));
  try {
    const payrollList = await getApi({
      url: `${DELETE_PAYROLL}/${credentials}`,
    });

    dispatch(success({ type: "DELETE_PAYROLL_SUCCESS", success: payrollList }));
    return payrollList;
  } catch (error) {
    dispatch(
      failure({
        type: "DELETE_PAYROLL_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const getMyPayrolls = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_MY_PAYROLLS_REQUEST" }));
  try {
    const myPayrolls = await postApi({
      url: `${GET_MY_PAYROLLS}`,
      credentials,
    });

    dispatch(success({ type: "GET_MY_PAYROLLS_SUCCESS", success: myPayrolls }));
    return myPayrolls;
  } catch (error) {
    dispatch(
      failure({
        type: "GET_MY_PAYROLLS_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};
