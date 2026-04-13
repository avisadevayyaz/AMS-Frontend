import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import LeavesHistoryScreen from "../../../../components/screens/HomeScreens/LeavesScreen/LeavesHistoryScreen/LeavesHistoryScreen";
import { getSpecificLeave } from "../redux/action";
import { selectAdmin, selectGetLeaveLoader, selectLeave } from "../../../../selectors/selectors";
import moment from "moment";

const LeavesHistory = () => {
  const dispatch = useDispatch();

  const admin = useSelector(selectAdmin);
  const userId = admin?._id;

  const leaveState = useSelector(selectLeave);
  const loader = useSelector(selectGetLeaveLoader);

  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const [selectedMonthYear, setSelectedMonthYear] = useState(new Date());

  useEffect(() => {
    const month = selectedMonthYear ? moment(selectedMonthYear).month() + 1 : moment().month() + 1;
    const year = selectedMonthYear ? moment(selectedMonthYear).year() : moment().year();

    dispatch(
      getSpecificLeave({
        userId,
        page: currentPage,
        limit,
        month,
        year,
      })
    );
  }, [userId, currentPage, selectedMonthYear, dispatch]);

  return (
    <LeavesHistoryScreen
      leaves={leaveState?.leaves || []}
      summary={leaveState?.summary}
      pagination={leaveState?.pagination}
      loader={loader}
      setCurrentPage={setCurrentPage}
      selectedMonthYear={selectedMonthYear}
      setSelectedMonthYear={setSelectedMonthYear}
    />
  );
};

export default LeavesHistory;
