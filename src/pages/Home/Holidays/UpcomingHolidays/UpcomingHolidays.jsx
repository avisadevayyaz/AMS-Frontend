import React, { useEffect, useState } from "react";
import HolidaysUpcomingScreen from "../../../../components/screens/HomeScreens/HolidaysScreen/UpcomingHolidaysScreen/HolidaysUpcomingScreen";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "use-debounce";
import { getAllHoliday } from "../redux/action";
import {
  selectHolidayDetail,
  selectHolidayDetailLoader,
} from "../../../../selectors/selectors";
import moment from "moment";

const UpcomingHolidays = () => {
  const loader = useSelector(selectHolidayDetailLoader);
  const holidaydata = useSelector(selectHolidayDetail);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchUsers, setSearchUsers] = useState("");
  const [searchTermDebounced] = useDebounce(searchUsers, 300);
  const [showModel, setShowModal] = useState(false);
  const [selectedMonthYear, setSelectedMonthYear] = useState(new Date());
  const storedRole = JSON.parse(localStorage.getItem("role"));
  const storedRoleSession = JSON.parse(sessionStorage.getItem("role"));
  const userRole = storedRole || storedRoleSession;
  const [filter, setFilter] = useState("all");
  const hasFilters = searchUsers !== "" || filter !== "all";
  const formattedMonthYear = selectedMonthYear
    ? moment(selectedMonthYear).format("YYYY-MM")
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
  }, [dispatch, currentPage, searchTermDebounced, filter, formattedMonthYear]);
  return (
    <HolidaysUpcomingScreen
      setSelectedMonthYear={setSelectedMonthYear}
      selectedMonthYear={selectedMonthYear}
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
  );
};

export default UpcomingHolidays;
