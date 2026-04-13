import { failure, request, success } from "../../../../redux/builder";
import {
  GET_ALL_DEPARTMENTS,
  GET_COMPANY,
  GET_SPECIFIC_USER,
  UPDATE_COMPANY,
  UPDATE_PASSWORD,
  UPDATE_USER,
} from "../../../../routes/routes";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getSpecificUser = (credentials) => async (dispatch) => {
  console.log("credtional", credentials);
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

export const updateUsers = (credentials, users) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_USERS_REQUEST" }));
  try {
    let updatedItem = await postApi({
      url: UPDATE_USER,
      credentials,
    });

    const userEmail = updatedItem?.user?.email;
    const updatedUsersList = users?.users?.map((user) =>
      user?.email === userEmail ? { ...user, ...updatedItem.user } : user
    );

    const updatedUsersState = {
      ...users,
      users: updatedUsersList,
    };

    dispatch(
      success({
        type: "UPDATE_USERS_SUCCESS",
        success: updatedUsersState,
      })
    );
    return updatedUsersState;
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_USERS_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const updatePassword = (credentials) => async (dispatch) => {
  console.log("credentials", credentials);
  dispatch(request({ type: "UPDATE_PASSWORD_REQUEST" }));
  try {
    const message = await postApi({ credentials, url: UPDATE_PASSWORD });

    dispatch(success({ type: "UPDATE_PASSWORD_SUCCESS", success: message }));
    return message;
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_PASSWORD_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const updateCompany = (credentials) => async (dispatch) => {
  console.log("credentials", credentials);
  dispatch(request({ type: "UPDATE_COMPANY_REQUEST" }));
  try {
    const company = await postApi({ credentials, url: UPDATE_COMPANY });

    dispatch(success({ type: "UPDATE_COMPANY_SUCCESS", success: company }));
    return company;
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_COMPANY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getCompany = () => async (dispatch) => {
  dispatch(request({ type: "GET_COMPANY_REQUEST" }));
  try {
    const company = await getApi({
      url: GET_COMPANY,
    });

    dispatch(success({ type: "GET_COMPANY_SUCCESS", success: company }));
  } catch (error) {
    dispatch(
      failure({ type: "GET_COMPANY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};
