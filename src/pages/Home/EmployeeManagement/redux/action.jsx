import {
  ADD_EMPLOYEE,
  BULK_EMPLOYEE,
  GET_ALL_USERS,
  GET_DEPARTMENT_DETAILS,
  GET_SPECIFIC_USER,
  UPDAT_EMPLOYEE,
} from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getAllUsers = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_USERS_REQUEST" }));
  try {
    const users = await postApi({ credentials, url: GET_ALL_USERS });

    dispatch(success({ type: "GET_ALL_USERS_SUCCESS", success: users }));
  } catch (error) {
    dispatch(
      failure({ type: "GET_ALL_USERS_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getSpecificUser = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_SPECIFIC_USER_REQUEST" }));
  try {
    const user = await getApi({
      credentials,
      url: `${GET_SPECIFIC_USER}/${credentials}`,
    });

    dispatch(success({ type: "GET_SPECIFIC_USER_SUCCESS", success: user }));
  } catch (error) {
    dispatch(
      failure({ type: "GET_SPECIFIC_USER_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const addEmployee = (credentials) => async (dispatch) => {
  dispatch(request({ type: "ADD_EMPLOYEE_REQUEST" }));
  try {
    const addEmployee = await postApi({ credentials, url: ADD_EMPLOYEE });

    dispatch(success({ type: "ADD_EMPLOYEE_SUCCESS", success: addEmployee }));
  } catch (error) {
    dispatch(
      failure({ type: "ADD_EMPLOYEE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getDeparmentById = (credentials) => async (dispatch) => {
  dispatch(request({ type: "DRPARTMENT_BYID_REQUEST" }));
  try {
    const Detail = await getById({
      url: `${GET_DEPARTMENT_DETAILS}/${credentials}`,
    });

    dispatch(success({ type: "DRPARTMENT_BYID_SUCCESS", success: Detail }));
  } catch (error) {
    dispatch(
      failure({ type: "DRPARTMENT_BYID_FAILURE", error: handleError(error) })
    );
    return showErrorToast(handleError(error));
  }
};

export const UpdateEmployee = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_EMPLOYEE_REQUEST" }));
  try {
    const EmployeeUpdate = await postApi({
      credentials,
      url: UPDAT_EMPLOYEE,
    });

    dispatch(
      success({ type: "UPDATE_EMPLOYEE_SUCCESS", success: EmployeeUpdate })
    );
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_EMPLOYEE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};
export const BulkEmployee = (credentials) => async (dispatch) => {
  dispatch(request({ type: "BULK_EMPLOYEE_REQUEST" }));
  try {
    const bulkEmployee = await postApi({ credentials, url: BULK_EMPLOYEE });

    dispatch(success({ type: "BULK_EMPLOYEE_SUCCESS", success: bulkEmployee }));
  } catch (error) {
    dispatch(
      failure({ type: "BULK_EMPLOYEE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};
