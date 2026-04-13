import { toast } from "react-toastify";

const successToastConfig = {
  theme: "colored",
  style: {
    background: "linear-gradient(to right, #72068b, #7e569c)",
    color: "white",
  },
  progressStyle: {
    background: "rgba(255, 255, 255, 0.7)",
  },
};

const errorToastConfig = {
  theme: "colored",
  style: {
    background: "linear-gradient(to right, #ff4e50, #783129)",
    color: "white",
  },
  progressStyle: {
    background: "rgba(255, 255, 255, 0.7)",
  },
};

export const showSuccessToast = (message) => {
  toast.success(message, successToastConfig);
};

export const showErrorToast = (message) => {
  console.log("showErrorToast", message);
  toast.error(message, errorToastConfig);
};

export const showWarningToast = (message) => {
  toast.warning(message, {
    ...successToastConfig,
    style: {
      ...successToastConfig.style,
      background: "linear-gradient(to right, #f7b733, #fc4a1a)",
    },
  });
};

export const showInfoToast = (message) => {
  toast.info(message, {
    ...successToastConfig,
    style: {
      ...successToastConfig.style,
      background: "linear-gradient(to right, #2193b0, #6dd5ed)",
    },
  });
};
