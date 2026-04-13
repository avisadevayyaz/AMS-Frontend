import {
  GET_USER_ATTENDANCE,
  GET_USER_PUNCH,
  MARK_ATTENDANCE,
} from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";

export const markAttendance = (credentials) => async (dispatch) => {
  dispatch(request({ type: "MARK_ATTENDANCE_REQUEST" }));
  try {
    const markAttendance = await postApi({
      credentials,
      url: `${MARK_ATTENDANCE}`,
    });

    dispatch(
      success({ type: "MARK_ATTENDANCE_SUCCESS", success: markAttendance })
    );
  } catch (error) {
    dispatch(
      failure({ type: "MARK_ATTENDANCE_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getUserPunch = (credentials) => async (dispatch) => {
  dispatch(
    request({
      type: "GET_USER_PUNCH_REQUEST",
      payload: credentials.attendanceId,
    })
  );
  try {
    const userPunch = await postApi({ credentials, url: `${GET_USER_PUNCH}` });

    dispatch({
      type: "GET_USER_PUNCH_SUCCESS",
      payload: {
        requestedAttendanceId: credentials.attendanceId,
        ...userPunch,
      },
    });
  } catch (error) {
    dispatch(
      failure({
        type: "GET_USER_PUNCH_FAILURE",
        error: handleError(error),
        payload: credentials.attendanceId,
      })
    );
    throw handleError(error);
  }
};

export const getAllAttendance = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_ALL_ATTENDANCE_REQUEST" }));
  try {
    const AllAttendance = await postApi({
      url: GET_USER_ATTENDANCE,
      credentials,
    });

    dispatch(
      success({ type: "GET_ALL_ATTENDANCE_SUCCESS", success: AllAttendance })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_ALL_ATTENDANCE_FAILURE",
        error: handleError(error),
      })
    );
  }
};
