import { failure, request, success } from "../../../../redux/builder";
import { GET_EMPLOYEE_SUMMARY } from "../../../../routes/routes";
import {  postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getEmployeeSummary = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_EMPLOYEE_SUMMARY_REQUEST" }));
  try {
    const employeeSummary = await postApi({
      credentials,
      url: `${GET_EMPLOYEE_SUMMARY}`,
    });

    dispatch(
      success({ type: "GET_EMPLOYEE_SUMMARY_SUCCESS", success: employeeSummary })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_EMPLOYEE_SUMMARY_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};