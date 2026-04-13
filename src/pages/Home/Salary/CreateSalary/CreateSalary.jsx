import React, { useEffect, useState } from "react";
import CreateSalaryScreen from "../../../../components/screens/HomeScreens/SalaryScrens/CreateSalaryScreen/CreateSalaryScreen";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../EmployeeManagement/redux/action";
import {
  selectCreateSalaryLoader,
  selectUpdateSalaryLoader,
  selectUsers,
} from "../../../../selectors/selectors";
import { useDebounce } from "use-debounce";
import { useFormik } from "formik";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { UpdateSalary, createsalary } from "../redux/action";
import * as Yup from "yup";
import { useLocation, useNavigate } from "react-router-dom";

const CreateSalary = () => {
  const dispatch = useDispatch();
  const createloader = useSelector(selectCreateSalaryLoader);
  const updateLoader = useSelector(selectUpdateSalaryLoader);
  const users = useSelector(selectUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTermDebounced] = useDebounce(searchTerm, 300);
  const { state } = useLocation();
  const navigate = useNavigate();
  const editingSalary = state?.salary || null;
  console.log("editingSalary", editingSalary);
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

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      selectedUser: editingSalary?.userId || null,
      basicSalary: editingSalary?.basicSalary
        ? Math.round(editingSalary.basicSalary)
        : "",
      allowances: {
        internet: editingSalary?.allowances?.internet
          ? Math.round(editingSalary.allowances.internet)
          : 0,
        transport: editingSalary?.allowances?.transport
          ? Math.round(editingSalary.allowances.transport)
          : 0,
        other: editingSalary?.allowances?.other
          ? Math.round(editingSalary.allowances.other)
          : 0,
      },
    },

    validationSchema: Yup.object({
      selectedUser: Yup.object()
        .nullable()
        .required("Please select an employee"),

      basicSalary: Yup.string()
        .required("Basic Salary is required")
        .matches(/^\d+$/, "Decimal values are not allowed")
        .test("min", "Cannot be negative", (val) => Number(val) >= 0),

      allowances: Yup.object({
        internet: Yup.string()
          .matches(/^\d+$/, "Decimal values are not allowed")
          .test("min", "Cannot be negative", (val) => Number(val) >= 0),
        transport: Yup.string()
          .matches(/^\d+$/, "Decimal values are not allowed")
          .test("min", "Cannot be negative", (val) => Number(val) >= 0),
        other: Yup.string()
          .matches(/^\d+$/, "Decimal values are not allowed")
          .test("min", "Cannot be negative", (val) => Number(val) >= 0),
      }),
    }),

    onSubmit: async (Values) => {
      console.log("Values", Values);
      try {
        const payload = {
          employeeId: Values.selectedUser._id,
          basicSalary: Values.basicSalary,
          allowances: Values.allowances,
        };
        if (editingSalary) {
          await dispatch(UpdateSalary(payload));
          showSuccessToast("Update Salary successfully");
          navigate("/salary/get");
        } else {
          await dispatch(createsalary(payload));
          showSuccessToast("Salary Create Success");
        }
      } catch (error) {
        console.log("Errror", error);
        showErrorToast(error?.message || "Something went wrong");

      } finally {
        formik.resetForm();
      }
    },
  });

  return (
    <div>
      <CreateSalaryScreen
        loader={createloader}
        Values={formik.values}
        errors={formik.errors}
        searchTerm={searchTerm}
        touched={formik.touched}
        selectedUser={selectedUser}
        updateLoader={updateLoader}
        showDropdown={showDropdown}
        filteredUsers={users?.users}
        editingSalary={editingSalary}
        setSearchTerm={setSearchTerm}
        setShowDropdown={setShowDropdown}
        handelSubmit={formik.handleSubmit}
        handleChange={formik.handleChange}
        handleUserSelect={handleUserSelect}
        handleClearUser={handleClearUser}
      />
    </div>
  );
};

export default CreateSalary;
