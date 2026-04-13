import { failure, request, success } from "../../../redux/builder";
import { SINGUP } from "../../../routes/routes";
import { postApi } from "../../../utils/api_methods";
import { handleError } from "../../../utils/handleError";

export const singup = (credentials) => async (dispatch) => {
  const { remember } = credentials;
  dispatch(request({ type: "SINGUP_REQUEST" }));
  try {
    const admin = await postApi({ login: true, credentials, url: SINGUP });
    const { accessToken, refreshToken, user } = admin;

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
    dispatch(success({ type: "SINGUP_SUCCESS", success: user }));
  } catch (error) {
    console.log("error in login action", error);
    dispatch(failure({ type: "SINGUP_FAILURE", error: handleError(error) }));
    throw handleError(error);
  }
};
