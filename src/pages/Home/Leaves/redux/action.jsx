import { failure, request, success } from "../../../../redux/builder";
import {
  APPROVEANDREJECT_LEAVE,
  CREATE_LEAVE,
  DELETE_LEAVE,
  GET_LEAVE,
  GET_LEAVE_DETAILS,
} from "../../../../routes/routes";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const getAllLeave = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_LEAVE_REQUEST" }));
  try {
    const Leavedata = await postApi({
      credentials,
      url: GET_LEAVE_DETAILS,
    });

    dispatch(success({ type: "GET_ALL_LEAVE_SUCCESS", success: Leavedata }));
  } catch (error) {
    dispatch(
      failure({ type: "GET_ALL_LEAVE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const CreateLeave = (credentials) => async (dispatch) => {
  dispatch(request({ type: "CREATE_LEAVE_REQUEST" }));
  try {
    const LeaveCreat = await postApi({
      credentials,
      url: CREATE_LEAVE,
    });

    dispatch(success({ type: "CREATE_LEAVE_SUCCESS", success: LeaveCreat }));
  } catch (error) {
    dispatch(
      failure({ type: "CREATE_LEAVE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};
export const LeaveApprovedAndReject = (credentials) => async (dispatch) => {
  dispatch(request({ type: "APPROVDdANDREJECT_LEAVE_REQUEST" }));
  try {
    const LeaveApprovedAndReject = await postApi({
      credentials,
      url: APPROVEANDREJECT_LEAVE,
    });

    dispatch(
      success({
        type: "APPROVDdANDREJECT_LEAVE_SUCCESS",
        success: LeaveApprovedAndReject,
      })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "APPROVDdANDREJECT_LEAVE_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const deleteLeave = (credentials) => async (dispatch) => {
  console.log("credentials", credentials);
  dispatch(request({ type: "DELETE_LEAVE_REQUEST" }));
  try {
    const deleteLeave = await getApi({
      url: `${DELETE_LEAVE}/${credentials}`,
    });

    dispatch(success({ type: "DELETE_LEAVE_SUCCESS", success: deleteLeave }));
  } catch (error) {
    dispatch(
      failure({ type: "DELETE_LEAVE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};


export const getSpecificLeave = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_LEAVE_REQUEST" }));
  try {
    const Leave = await postApi({
      credentials,
      url: GET_LEAVE,
    });

    dispatch(success({ type: "GET_LEAVE_SUCCESS", success: Leave }));
  } catch (error) {
    dispatch(
      failure({ type: "GET_LEAVE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};