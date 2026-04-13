import LeavesManageScreen from "../../../../components/screens/HomeScreens/LeavesScreen/LeavesManageScreen/LeavesManageScreen";
import FilterLeaveStatusModal from "../../../../components/Model/LeaveFilterModel/FilterLeaveStatusModal";
import LeaveRequestModal from "../../../../components/Model/LeaveRrquestModel/LeaveRequestModel";
import LeaveDeleteModel from "../../../../components/Model/LeaveDeleteModel/LeaveDeleteModel";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "use-debounce";
import { useFormik } from "formik";
import { useEffect } from "react";
import { useState } from "react";
import moment from "moment";
import * as Yup from "yup";
import React from "react";
import {
  selectApprovedAndRejectLoader,
  selectGetLeaveDetail,
  selectGetLeaveDetailLoader,
  selectdeleteLeaveLoader,
} from "../../../../selectors/selectors";
import {
  LeaveApprovedAndReject,
  deleteLeave,
  getAllLeave,
} from "../redux/action";
const LeavesManage = () => {
  const [selectedMonthYear, setSelectedMonthYear] = useState(new Date());
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [requestToDelete, setRequestToDelete] = useState(null);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterModalType, setFilterModalType] = useState("both");
  const [searchUsers, setSearchUsers] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const approvedLoader = useSelector(selectApprovedAndRejectLoader);
  const leavedelLoader = useSelector(selectdeleteLeaveLoader);
  const Getloader = useSelector(selectGetLeaveDetailLoader);
  const Leavesdata = useSelector(selectGetLeaveDetail);
  const [searchTermDebounced] = useDebounce(searchUsers, 300);
  const [dateRange, setDateRange] = useState([null, null]);

  const id = requestToDelete?._id;
  const [filter, setFilter] = useState({
    status: "all",
    leaveType: "all",
  });

  const hasFilters =
    searchUsers !== "" ||
    filter.status !== "all" ||
    filter.leaveType !== "all" ||
    (selectedMonthYear &&
      moment(selectedMonthYear).format("YYYY-MM") !==
      moment(new Date()).format("YYYY-MM")) ||
    (filter.fromDate && filter.toDate);

  const month = selectedMonthYear
    ? moment(selectedMonthYear).month() + 1
    : null;

  const year = selectedMonthYear ? moment(selectedMonthYear).year() : null;

  const dispatch = useDispatch();
  const limit = 10;
  useEffect(() => {
    const credentials = {
      page: currentPage,
      limit: limit,
      status: filter.status === "all" ? "" : filter.status,
      leaveType: filter.leaveType === "all" ? "" : filter.leaveType,
      name: searchTermDebounced,
      month: month,
      year: year,
      fromDate: filter.fromDate,   // send range
      toDate: filter.toDate,
    };

    dispatch(getAllLeave(credentials));
  }, [
    dispatch,
    currentPage,
    searchTermDebounced,
    filter,
    leavedelLoader,
    month,
    year,
  ]);

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      status: selectedRequest?.status
        ? selectedRequest.status.charAt(0).toUpperCase() +
        selectedRequest.status.slice(1).toLowerCase()
        : "Pending",
      reviewNotes: "",
    },

    validationSchema: Yup.object({
      status: Yup.string().required("Status is required"),
    }),

    onSubmit: async (values) => {
      const message = values?.status;
      try {
        const payload = {
          leaveId: selectedRequest?._id,
          status: values.status.toLowerCase(),
          reviewNotes: values.reviewNotes,
        };

        await dispatch(LeaveApprovedAndReject(payload));
        showSuccessToast(`${message} Success`);
        setShowModal(false);
        setSelectedRequest(null);
      } catch (error) {
        showErrorToast(error);
      } finally {
        formik.resetForm();
        setShowModal(false);
        setSelectedRequest(null);
      }
    },
  });

  const handleConfirmDel = async () => {
    try {
      await dispatch(deleteLeave(id));
      showSuccessToast("Leave deleted successfully");
      setShowDeleteModal(false);
    } catch (error) {
      showErrorToast(error);
    } finally {
      setShowDeleteModal(false);
      setRequestToDelete(null);
    }
  };

  const handleClearFilters = () => {
    setSearchUsers("");

    setFilter({
      status: "all",
      leaveType: "all",
      month: null,
      year: null,
      fromDate: null,
      toDate: null,
    });

    setSelectedMonthYear(null);
    setDateRange([null, null]);
    setCurrentPage(1);
  };


  const handleDeleteClick = (request) => {
    setRequestToDelete(request);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setRequestToDelete(null);
  };

  const handleOpenStatusFilterModal = () => {
    setFilterModalType("status");
    setShowFilterModal(true);
  };

  const handleOpenLeaveTypeFilterModal = () => {
    setFilterModalType("leaveType");
    setShowFilterModal(true);
  };

  const handleCloseFilterModal = () => {
    setShowFilterModal(false);
  };

  const handelopenrequest = (request) => {
    setSelectedRequest(request);
    setShowModal(true);
  };
  return (
    <>
      <LeavesManageScreen
        handleOpenStatusFilterModal={handleOpenStatusFilterModal}
        handleOpenLeaveTypeFilterModal={handleOpenLeaveTypeFilterModal}
        handleCloseFilterModal={handleCloseFilterModal}
        setSelectedMonthYear={setSelectedMonthYear}
        handleClearFilters={handleClearFilters}
        selectedMonthYear={selectedMonthYear}
        handleDeleteClick={handleDeleteClick}
        handelopenrequest={handelopenrequest}
        showFilterModal={showFilterModal}
        setSearchUsers={setSearchUsers}
        setCurrentPage={setCurrentPage}
        setDateRange={setDateRange}
        searchUsers={searchUsers}
        currentPage={currentPage}
        Leavesdata={Leavesdata}
        hasFilters={hasFilters}
        dateRange={dateRange}
        setFilter={setFilter}
        loader={Getloader}
        filter={filter}
      />

      <FilterLeaveStatusModal
        handleCloseModal={handleCloseFilterModal}
        showModal={showFilterModal}
        filterType={filterModalType}
        setFilter={setFilter}
        filter={filter}
      />

      <LeaveDeleteModel
        handleCloseDeleteModal={handleCloseDeleteModal}
        handleConfirmDel={handleConfirmDel}
        showDeleteModal={showDeleteModal}
        requestToDelete={requestToDelete}
        delloder={leavedelLoader}
      />

      {selectedRequest && (
        <LeaveRequestModal
          show={showModal && selectedRequest != null}
          onHide={() => setShowModal(false)}
          handleChange={formik.handleChange}
          handleSubmit={formik.handleSubmit}
          selectedRequest={selectedRequest}
          handleBlur={formik.handleBlur}
          touched={formik.touched}
          loader={approvedLoader}
          values={formik.values}
          errors={formik.errors}
          formik={formik}
        />
      )}
    </>
  );
};

export default LeavesManage;
