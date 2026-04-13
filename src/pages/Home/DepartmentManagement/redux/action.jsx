import {
  ADD_DEPARTMENT,
  DELETE_DEPARTMENT,
  GET_ALL_DEPARTMENTS,
  GET_DEPARTMENT_DETAILS,
  UPDATE_DEPARTMENT,
} from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { getApi, getById, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getAllDepartments = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_DEPARTMENTS_REQUEST" }));
  try {
    const departments = await postApi({
      credentials,
      url: `${GET_ALL_DEPARTMENTS}`,
    });

    dispatch(
      success({ type: "GET_ALL_DEPARTMENTS_SUCCESS", success: departments })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_DEPARTMENTS_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const addDepartment = (credentials, departments) => async (dispatch) => {
  dispatch(request({ type: "ADD_DEPARTMENT_REQUEST" }));
  try {
    const department = await postApi({ credentials, url: `${ADD_DEPARTMENT}` });
    const newDepartments = {
      ...departments,
      totalDepartments: departments?.totalDepartments + 1,
      departments: [...departments?.departments, department?.department],
    };
    dispatch(
      success({ type: "ADD_DEPARTMENT_SUCCESS", success: newDepartments })
    );
  } catch (error) {
    dispatch(
      failure({ type: "ADD_DEPARTMENT_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const updateDepartment = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_DEPARTMENT_REQUEST" }));
  try {
    const updateDepartments = await postApi({
      credentials,
      url: `${UPDATE_DEPARTMENT}`,
    });

    dispatch(
      success({ type: "UPDATE_DEPARTMENT_SUCCESS", success: updateDepartments })
    );
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_DEPARTMENT_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const deleteDepartment = (credentials) => async (dispatch) => {
  dispatch(request({ type: "DELETE_DEPARTMENT_REQUEST" }));
  try {
    const deleteDepartment = await getApi({
      credentials,
      url: `${DELETE_DEPARTMENT}/${credentials}`,
    });

    dispatch(
      success({ type: "DELETE_DEPARTMENT_SUCCESS", success: deleteDepartment })
    );
  } catch (error) {
    dispatch(
      failure({ type: "DELETE_DEPARTMENT_FAILURE", error: handleError(error) })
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
