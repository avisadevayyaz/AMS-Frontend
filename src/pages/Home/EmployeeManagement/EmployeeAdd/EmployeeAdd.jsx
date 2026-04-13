import EmployeeAddScreen from "../../../../components/screens/HomeScreens/EmployeeManagementScreens/EmployeeAddScreen/EmployeeAddScreen";
import {
  selectAddEmployee,
  selectAddEmployeeLoader,
  selectDepartments,
} from "../../../../selectors/selectors";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { getAllDepartments } from "../../DepartmentManagement/redux/action";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../redux/action";
import { useFormik } from "formik";
import moment from "moment";
import * as Yup from "yup";
import { uploadProfileImage } from "../../../../utils/api_methods";
import { FILES_UPLOAD } from "../../../../routes/routes";

const EmployeeAdd = () => {
  const addEmployeeLoader = useSelector(selectAddEmployeeLoader);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const departments = useSelector(selectDepartments);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllDepartments());
  }, []);

  useEffect(() => {
    if (departments?.departments?.length > 0) {
      setDepartmentOptions(
        departments.departments.map((department) => ({
          label: department?.name,
          value: department?._id,
        }))
      );
    }
  }, [departments]);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      gender: "",
      salary: "",
      address: "",
      position: "",
      dateOfBirth: "",
      departmentId: "",
      attendanceId: "",
      role: "employee",
      profileImage: null,
      country: "Pakistan",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelationship: "",
      hireDate: moment().format("YYYY-MM-DD"),
      defferedCut: false,
    },
    validationSchema: Yup.object().shape({
      name: Yup.string()
        .trim()
        .max(100, "Name must be less than 100 characters")
        .required("Name is required"),
      email: Yup.string()
        .trim()
        .email("Invalid email format")
        .matches(
          /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z]{2,})+$/,
          "Please enter a valid email"
        )
        .required("Email is required"),
      dateOfBirth: Yup.date()
        .max(new Date(), "Date of birth cannot be in the future")
        .required("Date of birth is required"),
      gender: Yup.string().oneOf(["male", "female", "other"], "Invalid gender"),
      phone: Yup.string()
        .trim()
        .matches(/^[0-9]{11}$/, "Phone must be exactly 11 digits"),
      role: Yup.string()
        .oneOf(["admin", "employee", "hr"], "Invalid role")
        .required("Role is required"),
      departmentId: Yup.string().when("role", {
        is: "employee",
        then: (schema) =>
          schema.required("Department is required for employees"),
        otherwise: (schema) => schema.notRequired(),
      }),
      position: Yup.string()
        .trim()
        .max(100, "Position must be less than 100 characters"),
      hireDate: Yup.date(),
      salary: Yup.number().min(0, "Salary cannot be negative").nullable(),
      attendanceId: Yup.number()
        .min(0, "Attendance Id cannot be negative")
        .nullable(),
      address: Yup.string().trim(),
      country: Yup.string().trim(),
      emergencyContactName: Yup.string().trim(),
      emergencyContactRelationship: Yup.string().trim(),
      emergencyContactPhone: Yup.string()
        .trim()
        .matches(/^[0-9]{11}$/, "Emergency phone must be exactly 11 digits"),
    }),
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values) => {
      const fileToUpload = selectedImage || values.profileImage;

      try {
        let imagesUrl = null;
        if (fileToUpload) {
          try {
            let userdata = JSON.parse(localStorage.getItem("admin"));
            if (!userdata) {
              userdata = JSON.parse(sessionStorage.getItem("admin"));
            }
            const id = userdata?._id;

            const response = await uploadProfileImage({
              url: FILES_UPLOAD,
              file: fileToUpload,
              userid: id,
            });

            imagesUrl =
              response?.url ||
              response?.data?.url ||
              response?.file_url ||
              response?.data?.file_url ||
              response?.imageUrl ||
              response?.data?.imageUrl ||
              null;

            if (!imagesUrl) {
              console.warn(
                "Warning: Image URL extraction failed. Response:",
                response
              );
            }
          } catch (error) {
            showErrorToast(
              "File upload failed: " + (error.message || "Unknown error")
            );
            return;
          }
        } else {
        }

        setLoading(true);
        const payload = {
          name: values.name,
          email: values.email,
          gender: values.gender || undefined,
          dateOfBirth: values.dateOfBirth,
          phone: values.phone || undefined,
          role: values.role,
          departmentId: values.departmentId || null,
          employeeId: values.employeeId || undefined,
          position: values.position || undefined,
          hireDate: values.hireDate,
          salary: values.salary ? parseFloat(values.salary) : undefined,
          attendanceId: values.attendanceId
            ? parseFloat(values.attendanceId)
            : undefined,
          address: values.address || undefined,
          country: values.country,
          profileUrl: imagesUrl,
          emergencyContact: {
            name: values.emergencyContactName || undefined,
            relationship: values.emergencyContactRelationship || undefined,
            phone: values.emergencyContactPhone || undefined,
          },
          defferedCut: values.defferedCut || false,
        };

        console.log("Add Employee Payload:", payload);

        Object.keys(payload).forEach((key) => {
          if (payload[key] === "" || payload[key] === undefined) {
            delete payload[key];
          }
        });
        await dispatch(addEmployee(payload));
        showSuccessToast("Employee added successfully");
        setLoading(false);
        setCurrentStep(1);
        setSelectedImage(null);
        setImagePreview(null);
      } catch (error) {
        console.error("Error adding employee:", error);

        const backendError = error?.response?.data?.error;
        if (backendError && backendError.includes("duplicate key")) {
          if (backendError.includes("attendanceId")) {
            showErrorToast(
              "Attendance ID already exists. Please use a unique ID."
            );
          } else if (backendError.includes("email")) {
            showErrorToast("Email already exists. Please use a unique email.");
          } else {
            showErrorToast("Duplicate entry found. Please check your data.");
          }
        } else {
          showErrorToast(
            error?.response?.data?.message ||
            error?.message ||
            "Failed to add employee"
          );
        }
      } finally {
        setLoading(false);
        formik.resetForm();
        setSelectedImage(null);
        setImagePreview(null);
      }
    },
  });

  const validateStep = async (step) => {
    const fieldsToValidate = {
      1: ["name", "email", "dateOfBirth", "phone", "gender", "attendanceId"],
      2: ["role", "departmentId", "position", "hireDate", "salary"],
      3: [
        "address",
        "country",
        "emergencyContactName",
        "emergencyContactRelationship",
        "emergencyContactPhone",
      ],
    };

    const fields = fieldsToValidate[step];
    const errors = await formik.validateForm();

    const stepHasErrors = fields.some((field) => errors[field]);

    if (stepHasErrors) {
      const touchedFields = {};
      fields.forEach((field) => {
        touchedFields[field] = true;
      });
      formik.setTouched(touchedFields);
      return false;
    }

    return true;
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file); // Store in separate state
      formik.setFieldValue("profileImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <EmployeeAddScreen
      loading={loading || addEmployeeLoader}
      departmentOptions={departmentOptions}
      handleImageChange={handleImageChange}
      setFieldValue={formik.setFieldValue}
      handleSubmit={formik.handleSubmit}
      handleChange={formik.handleChange}
      handlePrevious={handlePrevious}
      imagePreview={imagePreview}
      currentStep={currentStep}
      touched={formik.touched}
      handleNext={handleNext}
      values={formik.values}
      errors={formik.errors}
      formik={formik}
    />
  );
};

export default EmployeeAdd;
