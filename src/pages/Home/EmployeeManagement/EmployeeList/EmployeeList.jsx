import EmployeeListScreen from "../../../../components/screens/HomeScreens/EmployeeManagementScreens/EmployeeListScreen/EmployeeListScreen";
import {
  selectEmployeeUpdateLoader,
  selectUsers,
  selectUsersLoader,
  selectDepartments,
  selectBulkEmployeeLoader,
} from "../../../../selectors/selectors";
import EmployeeDelModel from "../../../../components/Model/EmployeeDelModel/EmployeeDelModel";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { getFieldSortState, handleSort } from "../../../../utils/utils";
import { updateUsers } from "../../../Login/redux/action";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { BulkEmployee, UpdateEmployee, getAllUsers } from "../redux/action";
import { useDebounce } from "use-debounce";
import EmployeeEditeModel from "../../../../components/Model/EmployeeEditeModel/EmployeeEditeModel";
import { getAllDepartments } from "../../DepartmentManagement/redux/action";
import { uploadProfileImage } from "../../../../utils/api_methods";
import { FILES_UPLOAD } from "../../../../routes/routes";
import BulkRemoteModel from "../../../../components/Model/BulkRemoteModal/BulkRemoteModel";
const EmployeeList = () => {
  const updateLoader = useSelector(selectEmployeeUpdateLoader);
  const bulkloader = useSelector(selectBulkEmployeeLoader);
  console.log("bulkloader", bulkloader);
  const user = useSelector(selectUsers);
  const firstUser = user?.users?.[0];
  const remoteMarkValue = firstUser?.remoteMarkattendance;
  console.log("remoteMarkValue", remoteMarkValue);
  const [showBanModel, setShowBanModel] = useState(false);
  const usersLoader = useSelector(selectUsersLoader);
  const [searchUsers, setSearchUsers] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [showBulkRemote, setShowBulkRemote] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortFields, setSortFields] = useState([]);
  const [delObject, setDelObject] = useState({});
  const [showEdit, setShowEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [profileFile, setProfileFile] = useState(null);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [yesLoading, setYesLoading] = useState(false);
  const [noLoading, setNoLoading] = useState(false);
  // const remoteMarkattendance = admin?.remoteMarkattendance;
  const departments = useSelector(selectDepartments);
  const users = useSelector(selectUsers);
  const [ban, setBan] = useState("all");
  const [ind, setInd] = useState(-1);
  const dispatch = useDispatch();
  const limit = 10;
  const [searchTermDebounced] = useDebounce(searchUsers, 300);
  const hasFilters = searchUsers === "" && ban === "all";
  const sort = sortFields.length > 0 ? sortFields : [];

  useEffect(() => {
    dispatch(getAllDepartments());
  }, [dispatch]);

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

  useEffect(() => {
    const credentials = {
      status: ban === "all" ? "" : ban,
      search: searchTermDebounced,
      currentPage: currentPage,
      isSuspended: false,
      limit: limit,
      sort: sort,
    };
    dispatch(getAllUsers(credentials));
  }, [
    dispatch,
    currentPage,
    searchTermDebounced,
    ban,
    sortFields,
    isChecked,
    updateLoader,
    bulkloader,
  ]);

  const handleToggleBan = async (email, isChecked, index, id) => {
    try {
      setInd(index);
      const payload = {
        id,
        email,
        status:
          isChecked == "suspended"
            ? "suspended"
            : isChecked
            ? "inactive"
            : "active",
      };

      setIsChecked(true);
      await dispatch(updateUsers(payload, users));

      let message = isChecked
        ? "User banned successfully"
        : "User unbanned successfully";

      showSuccessToast(message);
    } catch (err) {
      showErrorToast(err);
    } finally {
      setInd(-1);
      setDelObject({});
      setShowModal(false);
      setIsChecked(false);
    }
  };

  const handleUpdateEmployee = async (updatedUser) => {
    try {
      let profileUrl = updatedUser.profileUrl;

      if (profileUrl) {
        const response = await uploadProfileImage({
          url: FILES_UPLOAD,
          file: profileUrl,
          userid: updatedUser.id,
        });
        profileUrl = response?.url || response?.file_url || null;
      }
      await dispatch(UpdateEmployee({ ...updatedUser, profileUrl }));
      showSuccessToast("Update Employee");
      setShowEdit(false);
      setProfileFile(null);
      handleClose();
    } catch (error) {
      console.error("Update failed", error);
      showErrorToast(error);
    }
  };

  const handleCloseBanModel = () => {
    setShowBanModel(false);
  };

  const handleShowBanModel = () => {
    setShowBanModel(true);
  };

  const handleClearFilters = () => {
    setSearchUsers("");
    setSortFields([]);
    setCurrentPage(1);
    setBan("all");
  };

  const handleSortLocal = (field) => {
    handleSort(field, sortFields, setSortFields);
  };

  const getFieldSortStateLocal = (field) => {
    return getFieldSortState(field, sortFields);
  };

  const clearSorting = () => {
    setSortFields([]);
  };

  const handlCloseDelModel = () => {
    setShowModal(false);
  };

  const handleShowDelModel = ({ email, isChecked, index, id, name }) => {
    setDelObject({ email, isChecked, index, id, name });
    setShowModal(true);
  };
  const handleEditEmployee = (user) => {
    setSelectedUser(user);
    setProfileFile(null);
    setShowEdit(true);
  };

  const handleConfirmBulkRemote = async (value) => {
    try {
      if (value === true) {
        setYesLoading(true);
      } else {
        setNoLoading(true);
      }
      await dispatch(
        BulkEmployee({
          remoteMarkattendance: value,
        })
      );

      showSuccessToast("Bulk Remote Updated");
      setShowBulkRemote(false);
    } catch (error) {
      showErrorToast(error);
    } finally {
      setYesLoading(false);
      setNoLoading(false);
    }
  };

  const handleOpenBulkRemote = () => {
    setShowBulkRemote(true);
  };

  const handleCloseBulkRemote = () => {
    setShowBulkRemote(false);
  };

  return (
    <>
      <EmployeeListScreen
        handleOpenBulkRemote={handleOpenBulkRemote}
        handleEditEmployee={handleEditEmployee}
        getFieldSortState={getFieldSortStateLocal}
        handleCloseBanModel={handleCloseBanModel}
        handleClearFilters={handleClearFilters}
        handleShowBanModel={handleShowBanModel}
        handleShowDelModel={handleShowDelModel}
        handleBanChange={handleToggleBan}
        setCurrentPage={setCurrentPage}
        setSearchUsers={setSearchUsers}
        handleSort={handleSortLocal}
        clearSorting={clearSorting}
        showBanModel={showBanModel}
        searchUsers={searchUsers}
        currentPage={currentPage}
        hasFilters={hasFilters}
        sortFields={sortFields}
        loader={usersLoader}
        setBan={setBan}
        limit={limit}
        users={users}
        ban={ban}
        ind={ind}
      />

      <EmployeeDelModel
        handleCloseModal={handlCloseDelModel}
        handleConfirm={handleToggleBan}
        showModal={showModal}
        loader={updateLoader}
        delObject={delObject}
      />
      <EmployeeEditeModel
        show={showEdit}
        handleClose={() => {
          setShowEdit(false);
          setProfileFile(null);
        }}
        employee={selectedUser}
        profileFile={profileFile}
        updateLoader={updateLoader}
        onSave={handleUpdateEmployee}
        setProfileFile={setProfileFile}
        departmentOptions={departmentOptions}
      />
      <BulkRemoteModel
        noLoading={noLoading}
        show={showBulkRemote}
        yesLoading={yesLoading}
        remoteMarkValue={remoteMarkValue}
        handleClose={handleCloseBulkRemote}
        onConfirm={handleConfirmBulkRemote}
      />
    </>
  );
};

export default EmployeeList;
