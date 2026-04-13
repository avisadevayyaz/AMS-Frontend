
import { toast } from "react-toastify";
import { showErrorToast } from "./toastUtils";

export const handleError = (error) => {
  console.log("error in handleError", error);
  if (error.message === "Not Authorized") {
    return "Not Authorized";
  } else if (error?.response?.status > 200 && error?.response?.status < 500) {
    return error.response?.data.message;
  } else if (error?.response?.status === 500) {
    return error?.response?.statusText || "internal server error";
  }else {
    return error;
  }
};

export const toaster = ({ success, error }) => {
  if (success) {
    toast.success(success, { theme: "colored" });
  } else if (error) {
  // showErrorToast(handleError(error));
  }
};
