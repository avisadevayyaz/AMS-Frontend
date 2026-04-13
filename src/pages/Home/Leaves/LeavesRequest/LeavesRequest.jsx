import * as Yup from "yup";
import { useFormik } from "formik";
import { useDebounce } from "use-debounce";
import { CreateLeave } from "../redux/action";
import { useDispatch, useSelector } from "react-redux";
import { FILES_UPLOAD } from "../../../../routes/routes";
// import { uploadfile } from "../../../../utils/api_methods";
import React, { useRef, useState, useEffect } from "react";
import { selectUsers } from "../../../../selectors/selectors";
import { uploadProfileImage } from "../../../../utils/api_methods";
import { getAllUsers } from "../../EmployeeManagement/redux/action";
import { selectCreateLeaveLoader } from "../../../../selectors/selectors";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import LeavesRequestScreen from "../../../../components/screens/HomeScreens/LeavesScreen/LeavesRequestScreen/LeavesRequestScreen";

const LeavesRequest = () => {
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const Createloader = useSelector(selectCreateLeaveLoader);
  const [attachmentPreview, setAttachmentPreview] = useState(null);
  const users = useSelector(selectUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTermDebounced] = useDebounce(searchTerm, 300);

  useEffect(() => {
    const credentials = {
      search: searchTermDebounced,
      currentPage: 1,
      limit: 100,
    };
    dispatch(getAllUsers(credentials));
  }, [searchTermDebounced, dispatch]);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    formik.setFieldValue("selectedUser", user);
    setShowDropdown(false);
    setSearchTerm("");
  };

  const handleClearUser = () => {
    setSelectedUser(null);
    formik.setFieldValue("selectedUser", null);
  };

  const handleAttachmentClick = () => {
    fileRef.current.click();
  };

  const handleAttachmentChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      formik.setFieldValue("attachment", file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachmentPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const formik = useFormik({
    initialValues: {
      leaveType: "casual",
      numberOfDays: 1,
      startDate: "",
      endDate: "",
      reason: "",
      isHalfDay: false,
      halfDayType: "",
      halfDayType: "",
      attachment: null,
      selectedUser: null,
    },
    validationSchema: Yup.object({
      leaveType: Yup.string().required("Leave Type is required"),
      numberOfDays: Yup.number().min(1).required("Number of Days is required"),
      startDate: Yup.date().required("Start Date is required"),
      endDate: Yup.date()
        .min(Yup.ref("startDate"))
        .required("End Date is required"),
      reason: Yup.string().required("Reason is required"),
      halfDayType: Yup.string().when("isHalfDay", {
        is: true,
        then: (schema) => schema.required("Half Day Type is required"),
        otherwise: (schema) => schema.nullable(),
      }),
      selectedUser: Yup.object().nullable(),
    }),
    onSubmit: async (values) => {
      console.log("values", values);
      console.log("selectedUser", values.selectedUser);
      console.log("selectedUser._id", values.selectedUser?._id);
      try {
        let attachmentUrl = null;
        if (values.attachment) {
          try {
            let userData = JSON.parse(localStorage.getItem("admin"));
            if (!userData) {
              userData = JSON.parse(sessionStorage.getItem("admin"));
            }
            const userId = userData?.id || userData?._id;

            const response = await uploadProfileImage({
              url: FILES_UPLOAD,
              file: values.attachment,
              userid: userId,
            });
            console.log("response", response);

            attachmentUrl =
              response?.file_url ||
              response?.url ||
              response?.data?.fileUrl ||
              response?.data?.url ||
              response?.data?.file ||
              response?.data;
            console.log("attachmentUrl", attachmentUrl);
          } catch (uploadError) {
            showErrorToast(
              "File upload failed: " + (uploadError.message || "Unknown error")
            );
            return;
          }
        }

        const payload = {
          leaveType: values.leaveType,
          fromDate: values.startDate,
          toDate: values.endDate,
          reason: values.reason,
          isHalfDay: values.isHalfDay,
          ...(values.isHalfDay && { halfDayType: values.halfDayType }),
          attachments: attachmentUrl,
        };

        if (values.selectedUser) {
          payload.email = values.selectedUser.email;
        }

        await dispatch(CreateLeave(payload));
        showSuccessToast("Leave request submitted successfully");
      } catch (error) {
        showErrorToast(error);
      } finally {
        formik.resetForm();
        setAttachmentPreview(null);
      }
    },
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      formik.setFieldValue("attachment", file);
    }
  };

  return (
    <LeavesRequestScreen
      formik={formik}
      fileRef={fileRef}
      errors={formik.errors}
      values={formik.values}
      searchTerm={searchTerm}
      touched={formik.touched}
      showDropdown={showDropdown}
      Createloader={Createloader}
      selectedUser={selectedUser}
      filteredUsers={users?.users}
      setSearchTerm={setSearchTerm}
      handleBlur={formik.handleBlur}
      setShowDropdown={setShowDropdown}
      handleClearUser={handleClearUser}
      handleChange={formik.handleChange}
      handleSubmit={formik.handleSubmit}
      handleUserSelect={handleUserSelect}
      handleFileChange={handleFileChange}
      attachmentPreview={attachmentPreview}
      handleAttachmentClick={handleAttachmentClick}
      handleAttachmentChange={handleAttachmentChange}
    />
  );
};

export default LeavesRequest;
