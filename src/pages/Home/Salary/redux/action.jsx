import { failure, request, success } from "../../../../redux/builder";
import {
  CREATE_INCREMENT_SALARY,
  CREATE_SALARY,
  GET_ALL_INCREMENT,
  GET_ALL_SALARY,
  GET_INCREMENT_BY_ID,
  UPDATE_SALARY,
  GET_ALL_DEDUCTION,
  GET_DEDUCTION_BY_ID
} from "../../../../routes/routes";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getAllSalary = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_SALARY_REQUEST" }));
  try {
    const SalaryDetail = await postApi({
      url: GET_ALL_SALARY,
      credentials,
    });

    dispatch(
      success({ type: "GET_ALL_SALARY_SUCCESS", success: SalaryDetail })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_SALARY_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const createsalary = (credentials) => async (dispatch) => {
  dispatch(request({ type: "CREATE_SALARY_REQUEST" }));
  try {
    const SalaryDetail = await postApi({
      credentials,
      url: `${CREATE_SALARY}`,
    });

    dispatch(success({ type: "CREATE_SALARY_SUCCESS", success: SalaryDetail }));
  } catch (error) {
    dispatch(
      failure({ type: "CREATE_SALARY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const createIncrementSalary = (credentials) => async (dispatch) => {
  dispatch(request({ type: "CREATE_INCREMENT_SALARY_REQUEST" }));
  try {
    const increment = await postApi({
      credentials,
      url: `${CREATE_INCREMENT_SALARY}`,
    });

    dispatch(
      success({ type: "CREATE_INCREMENT_SALARY_SUCCESS", success: increment })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "CREATE_INCREMENT_SALARY_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const getIncrementById = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_INCREMENT_BY_ID_REQUEST" }));
  try {
    const incrementDetails = await getApi({
      url: `${GET_INCREMENT_BY_ID}/${credentials}`,
    });

    dispatch(
      success({
        type: "GET_INCREMENT_BY_ID_SUCCESS",
        success: incrementDetails,
      })
    );
    return incrementDetails;
  } catch (error) {
    dispatch(
      failure({
        type: "GET_INCREMENT_BY_ID_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const getAllIncrement = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_INCREMENT_REQUEST" }));
  try {
    const increment = await postApi({
      url: GET_ALL_INCREMENT,
      credentials,
    });

    dispatch(
      success({ type: "GET_ALL_INCREMENT_SUCCESS", success: increment })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_INCREMENT_FAILURE",
        error: handleError(error),
      })
    );
  }
};

export const UpdateSalary = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_SALARY_REQUEST" }));
  try {
    const salaryUpdate = await postApi({
      credentials,
      url: UPDATE_SALARY,
    });

    dispatch(success({ type: "UPDATE_SALARY_SUCCESS", success: salaryUpdate }));
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_SALARY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getDeductionById = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_DEDUCTION_BY_ID_REQUEST" }));
  try {
    const deductionDetails = await getApi({
      url: `${GET_DEDUCTION_BY_ID}/${credentials}`,
    });

    dispatch(success({ type: "GET_DEDUCTION_BY_ID_SUCCESS", success: deductionDetails }));
    return deductionDetails;
  } catch (error) {
    dispatch(
      failure({
        type: "GET_DEDUCTION_BY_ID_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const getAllDeduction = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_DEDUCTION_REQUEST" }));
  try {
    const deduction = await postApi({
      url: GET_ALL_DEDUCTION,
      credentials
    });

    dispatch(
      success({ type: "GET_ALL_DEDUCTION_SUCCESS", success:deduction })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_DEDUCTION_FAILURE",
        error: handleError(error),
      }))
  }
}