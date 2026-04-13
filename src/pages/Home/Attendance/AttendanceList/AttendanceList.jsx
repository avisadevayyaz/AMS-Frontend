import { useEffect } from "react";
import { useMemo } from "react";
import { useState } from "react";
import {
  selectAdmin,
  selectEmployeeAttendance,
  selectEmployeeAttendanceLoader,
  selectGetUserByAttendanceId,
  selectGetUserByAttendanceIdLoader,
} from "../../../../selectors/selectors";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getEmployeeAttendance } from "../../DeviceAttendance/redux/action";
import {
  baseThemes,
  colorSchemes,
  iconSets,
  monthOptions,
} from "../../../../utils/utils";
import AttendanceListScreen from "../../../../components/screens/HomeScreens/AttendanceScreen/AttendanceListScreen/AttendanceListScreen";

const AttendanceList = () => {
  const loader = useSelector(selectEmployeeAttendanceLoader);
  const admin = useSelector(selectAdmin);

  const [selectedMonth, setSelectedMonth] = useState(
    monthOptions[new Date().getMonth()]
  );
  const userByAttendanceId = useSelector(selectGetUserByAttendanceId);
  const employeeAttendance = useSelector(selectEmployeeAttendance);
  const [colorScheme, setColorScheme] = useState(colorSchemes[0]);
  const [baseTheme, setBaseTheme] = useState(baseThemes[0]);
  const attendanceData = employeeAttendance?.attendance;
  const [iconSet, setIconSet] = useState(iconSets[0]);
  const summary = employeeAttendance?.summary;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const id = admin?.attendanceId;

  useEffect(() => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    const payload = {
      userId: Number(id),
      year: currentYear,
      month: Number(selectedMonth.id),
    };

    dispatch(getEmployeeAttendance(payload));
  }, [id, dispatch, selectedMonth]);

  const theme = useMemo(() => {
    let theme = baseTheme.value;
    if (colorScheme.value) {
      theme = theme.withPart(colorScheme.value);
    }
    if (iconSet.value) {
      theme = theme.withPart(iconSet.value);
    }
    return theme;
  }, [baseTheme, colorScheme, iconSet]);

  return (
    <AttendanceListScreen
      theme={theme}
      loader={loader}
      summary={summary}
      iconSet={iconSet}
      iconSets={iconSets}
      baseTheme={baseTheme}
      setIconSet={setIconSet}
      baseThemes={baseThemes}
      colorScheme={colorScheme}
      setBaseTheme={setBaseTheme}
      colorSchemes={colorSchemes}
      userInfo={userByAttendanceId}
      attendanceData={attendanceData}
      setColorScheme={setColorScheme}
      monthOptions={monthOptions}
      selectedMonth={selectedMonth}
      onMonthChange={setSelectedMonth}
    />
  );
};

export default AttendanceList;
