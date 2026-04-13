import SettingsProfileScreen from "../../../../components/screens/HomeScreens/SettingScreen/SettingsProfileScreen/SettingsProfileScreen";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { useDispatch, useSelector } from "react-redux";
import React, { useState } from "react";
import {
  selectDepartments,
  selectUser,
  selectUserLoader,
  selectUsersUpdateLoader,
} from "../../../../selectors/selectors";
import { useFormik } from "formik";
import { useEffect } from "react";
import * as Yup from "yup";
import {
  getAllDepartments,
  getSpecificUser,
  updatePassword,
  updateUsers,
} from "../redux/action";
import { uploadProfileImage } from "../../../../utils/api_methods";
import { FILES_UPLOAD } from "../../../../routes/routes";

const SettingsProfile = () => {
  const user = useSelector(selectUser);
  const [IsEditing, setIsEditing] = useState(false);

  const departments = useSelector(selectDepartments);
  // const userLoader = useSelector(selectUsersUpdateLoader);
  const [passwordLoader, setPasswordLoader] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [hasImageChanged, setHasImageChanged] = useState(false);
  const loader = useSelector(selectUsersUpdateLoader);
  const [userLoader, setUserLoader] = useState(false);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const loaclemploy = JSON.parse(localStorage.getItem("admin"));
  const localemploySession = JSON.parse(sessionStorage.getItem("admin"));
  const storedRole = JSON.parse(localStorage.getItem("role"));
  const storedRoleSession = JSON.parse(sessionStorage.getItem("role"));
  const userRole = storedRole || storedRoleSession;
  const isAdmin = userRole?.toLowerCase() === "admin";
  const isHR = userRole?.toLowerCase() === "hr";
  const isEmployee = userRole?.toLowerCase() === "employee";
  const employe = loaclemploy || localemploySession;
  const dispatch = useDispatch();
  const iduser = user?.user?._id;
  const users = user?.user;
  const id = employe?._id;

  useEffect(() => {
    dispatch(getAllDepartments());
  }, [id]);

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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setHasImageChanged(true);
      formik.setFieldValue("profileImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: users?.name || "",
      email: users?.email || "",
      phone: users?.phone || "",
      dateOfBirth: users?.dateOfBirth || "",
      address: users?.address || "",
      country: users?.country || "",
      position: users?.position || "",
      departmentId: users?.departmentId?._id || "",
      hireDate: users?.hireDate || "",
      salary: users?.salary || "",
      role: users?.role || "",
      attendanceId: users?.attendanceId || "",
      emergencyContact: {
        name: users?.emergencyContact?.name || "",
        relationship: users?.emergencyContact?.relationship || "",
        phone: users?.emergencyContact?.phone || "",
      },
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
      profileImage: null,
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Full Name required"),
      email: Yup.string().email("Invalid Email").required("Email required"),
      phone: Yup.string().required("Phone required"),
      dateOfBirth: Yup.date().required("DOB required"),
      address: Yup.string(),
      country: Yup.string(),
      oldPassword: Yup.string().test(
        "required-if-newPassword",
        "Old Password required",
        function (value) {
          const { newPassword, confirmPassword } = this.parent;
          if (newPassword || confirmPassword) {
            return value && value.trim() !== "";
          }
          return true;
        }
      ),
      newPassword: Yup.string().test(
        "required-if-oldPassword",
        "New Password required",
        function (value) {
          const { oldPassword, confirmPassword } = this.parent;
          if (oldPassword || confirmPassword) {
            return value && value.trim() !== "";
          }
          return true;
        }
      ),
      confirmPassword: Yup.string().oneOf(
        [Yup.ref("newPassword")],
        "Passwords must match"
      ),
    }),
    onSubmit: async (values) => {
      try {
        let imagesurl = null;

        if (selectedImage) {
          const response = await uploadProfileImage({
            url: FILES_UPLOAD,
            file: selectedImage,
            userid: id,
          });

          imagesurl =
            response?.url ||
            response?.data?.url ||
            response?.file_url ||
            response?.data?.file_url ||
            response?.imageUrl ||
            response?.data?.imageUrl ||
            null;
        } else {
          console.log("No profile image selected");
        }

        const isPasswordUpdating =
          values.oldPassword.trim() !== "" && values.newPassword.trim() !== "";
        if (isPasswordUpdating) {
          setPasswordLoader(true);
          const passwordPayload = {
            id: iduser,
            oldPassword: values.oldPassword,
            newPassword: values.newPassword,
          };

          await dispatch(updatePassword(passwordPayload));
          showSuccessToast("Password updated successfully");
          setPasswordLoader(false);
          return;
        }
        setUserLoader(true);
        const payload = {
          id: iduser,
          name: values.name,
          email: values.email,
          phone: values.phone,
          dateOfBirth: values.dateOfBirth,
          address: values.address,
          country: values.country,
          position: values.position,
          departmentId: values.departmentId,
          hireDate: values.hireDate,
          salary: values.salary,
          role: values.role,
          attendanceId: values.attendanceId,
          emergencyContact: values.emergencyContact,
          profileUrl: imagesurl,
        };

        await dispatch(updateUsers(payload));
        showSuccessToast("User updated successfully");
        setUserLoader(false);
      } catch (error) {
        console.error("Form submission error:", error);
        showErrorToast(error?.message || "An error occurred");
      } finally {
        formik.resetForm();
        setPasswordLoader(false);
        setUserLoader(false);
        setHasImageChanged(false);
        setSelectedImage(null);
        setIsEditing(false);
      }
    },
  });

  const [isPasswordEditing, setIsPasswordEditing] = useState(false);

  const canEdit = (field) => {
    if (["oldPassword", "newPassword", "confirmPassword"].includes(field)) {
      return isPasswordEditing;
    }

    if (!IsEditing) return false;

    if (isAdmin || isHR) return true;

    const employeeAllowed = [
      "name",
      "email",
      "phone",
      "address",
      "emergencyName",
      "emergencyRelation",
      "emergencyPhone",
    ];

    return employeeAllowed.includes(field);
  };
  useEffect(() => {
    dispatch(getSpecificUser(id));
  }, [dispatch, id, loader]);

  return (
    <SettingsProfileScreen
      user={users}
      formik={formik}
      isAdmin={isAdmin}
      canEdit={canEdit}
      dirty={!formik.dirty}
      IsEditing={IsEditing}
      errors={formik.errors}
      values={formik.values}
      isEmployee={isEmployee}
      userLoader={userLoader}
      touched={formik.touched}
      imagePreview={imagePreview}
      setIsEditing={setIsEditing}
      handleBlur={formik.handleBlur}
      passwordLoader={passwordLoader}
      handleChange={formik.handleChange}
      handleSubmit={formik.handleSubmit}
      setFieldValue={formik.setFieldValue}
      handleImageChange={handleImageChange}
      departmentOptions={departmentOptions}
      hasImageChanged={hasImageChanged}
      isPasswordEditing={isPasswordEditing}
      setIsPasswordEditing={setIsPasswordEditing}
    />
  );
};

export default SettingsProfile;
