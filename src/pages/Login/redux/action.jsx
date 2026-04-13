import { failure, request, success } from "../../../redux/builder";
import { handleError, toaster } from "../../../utils/handleError";
import { postApi } from "../../../utils/api_methods";
import {
  UPDATE_PASSWORD,
  UPDATE_USER,
  VERIFY_OTP,
  SEND_OTP,
  LOGIN,
} from "../../../routes/routes";

export const login = (credentials) => async (dispatch) => {
  const { remember } = credentials;
  dispatch(request({ type: "LOGIN_REQUEST" }));
  try {
    const admin = await postApi({ login: true, credentials, url: LOGIN });
    const { accessToken, refreshToken, user } = admin

    if (remember) {
      localStorage.setItem("refreshToken", JSON.stringify(refreshToken));
      localStorage.setItem("accessToken", JSON.stringify(accessToken));
      localStorage.setItem("role", JSON.stringify(user.role));
      localStorage.setItem("admin", JSON.stringify(user));

    } else {
      sessionStorage.setItem("refreshToken", JSON.stringify(refreshToken));
      sessionStorage.setItem("accessToken", JSON.stringify(accessToken));
      sessionStorage.setItem("role", JSON.stringify(user.role));
      sessionStorage.setItem("admin", JSON.stringify(user));
    }
    dispatch(success({ type: "LOGIN_SUCCESS", success: user }));
  } catch (error) {
    console.log("error in login action", error);
    dispatch(failure({ type: "LOGIN_FAILURE", error: handleError(error) }));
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
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_USERS_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const sendOtp = (credentials) => async (dispatch) => {
  dispatch(request({ type: "SEND_EMAIL_REQUEST" }));
  try {
    const message = await postApi({ credentials, url: SEND_OTP });

    await dispatch(success({ type: "SEND_EMAIL_SUCCESS", success: message }));
    return { status: 200, toaster: toaster({ success: message }) };
  } catch (error) {
    dispatch(
      failure({ type: "SEND_EMAIL_FAILURE", error: handleError(error) })
    );
    return { status: 400, toaster: toaster({ error: error }) };
  }
};

export const verifyOtp = (credentials) => async (dispatch) => {
  dispatch(request({ type: "VERIFY_EMAIL_REQUEST" }));
  try {
    const message = await postApi({ credentials, url: VERIFY_OTP });

    dispatch(success({ type: "VERIFY_EMAIL_SUCCESS", success: message }));
    return { status: 200, toaster: toaster({ success: message }) };
  } catch (error) {
    dispatch(
      failure({ type: "VERIFY_EMAIL_FAILURE", error: handleError(error) })
    );
    return { status: 400, toaster: toaster({ error: error }) };
  }
};

export const updatePassword = (credentials) => async (dispatch) => {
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

export const updateProfile = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_ADMIN_REQUEST" }));
  try {
    let updated = await postApi({
      credentials,
      url: UPDATE_USER,
    });

    const isRemember = localStorage.getItem("admin");

    if (isRemember) {
      localStorage.setItem("admin", JSON.stringify(updated));
    } else {
      sessionStorage.setItem("admin", JSON.stringify(updated));
    }

    const message = credentials.newEmail
      ? "Email updated successfully"
      : "Profile updated successfully";

    dispatch(success({ type: "UPDATE_ADMIN_SUCCESS", success: updated }));
    return message;
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_ADMIN_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const logout = () => ({
  type: "LOGOUT",
});
