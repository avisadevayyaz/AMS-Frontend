import HolidaysManageScreen from "../../../../components/screens/HomeScreens/HolidaysScreen/HolidaysManageScreen/HolidaysManageScreen";
import DeleteDepartmentModal from "../../../../components/screens/HomeScreens/DepartmentsScreens/ManageDepartmentsScreen/DeleteDepartmentModel";
import { useDispatch, useSelector } from "react-redux";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";
import { deleteHoliday, getAllHoliday } from "../redux/action";
import { useDebounce } from "use-debounce";
import { useEffect } from "react";
import { useState } from "react";
import moment from "moment";
import React from "react";
import {
  selectDeleteHolidayDetailLoader,
  selectHolidayDetail,
  selectHolidayDetailLoader,
} from "../../../../selectors/selectors";

const HolidaysManage = () => {
  const loader = useSelector(selectHolidayDetailLoader);
  const delholiLoader = useSelector(selectDeleteHolidayDetailLoader);
  const holidaydata = useSelector(selectHolidayDetail);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchUsers, setSearchUsers] = useState("");
  const [selectedDehId, setSelectedDehId] = useState(null);
  const [showdeletModel, setShowdeletModel] = useState(false);
  const [searchTermDebounced] = useDebounce(searchUsers, 300);
  const [showModel, setShowModal] = useState(false);
  const storedRole = JSON.parse(localStorage.getItem("role"));
  const storedRoleSession = JSON.parse(sessionStorage.getItem("role"));
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const userRole = storedRole || storedRoleSession;
  const [filter, setFilter] = useState("all");
  const hasFilters =
    searchUsers !== "" ||
    filter !== "all" ||
    selectedMonth !== "" ||
    selectedYear !== "";


  const formattedMonthYear =
    selectedMonth !== "" && selectedYear !== ""
      ? moment({
        year: Number(selectedYear),
        month: Number(selectedMonth),
      }).format("YYYY-MM")
      : "";

  const dispatch = useDispatch();
  const limit = 10;
  useEffect(() => {
    const credentials = {
      status: filter === "all" ? "" : filter,
      currentPage: currentPage,
      limit: limit,
      name: searchTermDebounced,
      month: formattedMonthYear,
    };
    dispatch(getAllHoliday(credentials));
  }, [
    dispatch,
    currentPage,
    searchTermDebounced,
    filter,
    delholiLoader,
    formattedMonthYear,
  ]);

  const handleConfirmDel = async () => {
    try {
      await dispatch(deleteHoliday(selectedDehId));
      showSuccessToast("holiday deleted successfully");
    } catch (error) {
      showErrorToast(error);
    } finally {
      setShowdeletModel(false);
      setSelectedDehId(null);
    }
  };

  const handleShowModel = () => {
    setShowModal(true);
  };
  const handleCloseModel = () => {
    setShowModal(false);
  };
  const handleClearFilters = () => {
    setSelectedMonth("");
    setSelectedYear("");
    setSearchUsers("");
    setFilter("all");
    setCurrentPage(1);
  };


  const HandelopenModel = (id) => {
    setSelectedDehId(id);
    setShowdeletModel(true);
  };
  const handleCloseDelModel = () => {
    setShowdeletModel(false);
    setSelectedDehId(null);
  };

  return (
    <>
      <HolidaysManageScreen
        handleClearFilters={handleClearFilters}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        setSelectedMonth={setSelectedMonth}
        setSelectedYear={setSelectedYear}
        handleCloseModel={handleCloseModel}
        HandelopenModel={HandelopenModel}
        handleShowModel={handleShowModel}
        setCurrentPage={setCurrentPage}
        setSearchUsers={setSearchUsers}
        setShowModal={setShowModal}
        holidaydata={holidaydata}
        currentPage={currentPage}
        hasFilters={hasFilters}
        setFilter={setFilter}
        showModel={showModel}
        userRole={userRole}
        loader={loader}
        filter={filter}
      />
      <DeleteDepartmentModal
        handleCloseModal={handleCloseDelModel}
        handleConfirm={handleConfirmDel}
        departmentData={selectedDehId}
        showModal={showdeletModel}
        loader={delholiLoader}
      />
    </>
  );
};

export default HolidaysManage;
