import DeviceAttendanceReportsDetailsScreen from '../../../../components/screens/HomeScreens/DeviceAttendanceScreen/DeviceAttendanceReportsDetailsScreen/DeviceAttendanceReportsDetailsScreen'
import { selectEmployeeAttendance, selectEmployeeAttendanceLoader, selectGetUserByAttendanceId, selectGetUserByAttendanceIdLoader, selectSelectedMonth, selectSelectedYear, selectUpdateEmployeeAttendance, selectUpdateEmployeeAttendanceLoader } from '../../../../selectors/selectors';
import { getEmployeeAttendance, getUserByAttendanceId, updateEmployeeByAttendance } from '../redux/action';
import { baseThemes, colorSchemes, iconSets } from '../../../../utils/utils';
import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { showErrorToast, showSuccessToast } from '../../../../utils/toastUtils';

const DeviceAttendanceReportsDetails = () => {
    const updateEmployeeAttendanceLoader = useSelector(selectUpdateEmployeeAttendanceLoader);
    const getUserByAttendanceIdLoader = useSelector(selectGetUserByAttendanceIdLoader);
    const employeeAttendanceLoader = useSelector(selectEmployeeAttendanceLoader);
    const updateEmployeeAttendance = useSelector(selectUpdateEmployeeAttendance);
    const userByAttendanceId = useSelector(selectGetUserByAttendanceId);
    const employeeAttendance = useSelector(selectEmployeeAttendance);
    const summary = employeeAttendance?.summary;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const monthState = useSelector(selectSelectedMonth)
    const yearState = useSelector(selectSelectedYear)

    const month = monthState?.id;
    const year = yearState?.id

    const [colorScheme, setColorScheme] = useState(colorSchemes[0]);
    const [baseTheme, setBaseTheme] = useState(baseThemes[0]);
    const [iconSet, setIconSet] = useState(iconSets[0]);
    const [canUpdate, setCanUpdate] = useState(false);
    const [updatedRow, setUpdatedRow] = useState(null);


    const attendanceData = employeeAttendance?.attendance;

    useEffect(() => {
        dispatch(getUserByAttendanceId({
            id: Number(id),
            year: year,
            month: month,
        }));
        const payload = {
            userId: Number(id),
            year: year,
            month: month,
        }
        dispatch(getEmployeeAttendance(payload));
    }, [id, dispatch, month, year])

    const handleBack = () => {
        navigate('/device/attendance/reports');
    };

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


  const handleUpdate = async () => {
  try {
    if (!updatedRow?._id) {
      showErrorToast("Please select a row to update");
      return;
    }

    const payload = {
      id: updatedRow._id,
      checkIn: updatedRow.checkIn,
      checkOut: updatedRow.checkOut,
      breakIn: updatedRow.breakIn,
      breakOut: updatedRow.breakOut,
      status: updatedRow.status,
      isManual:
        updatedRow.isManual === true ||
        updatedRow.isManual === "true",
    };

    await dispatch(updateEmployeeByAttendance(payload));

    showSuccessToast("Attendance updated successfully");

    setCanUpdate(false);
    setUpdatedRow(null);
  } catch (error) {
    console.error("Update attendance error:", error);
    showErrorToast(
      error?.message || "Failed to update attendance"
    );
  }
};



    return (
        <DeviceAttendanceReportsDetailsScreen
            updateEmployeeAttendance={updateEmployeeAttendance}
            updateLoader={updateEmployeeAttendanceLoader}
            attendanceData={attendanceData}
            setColorScheme={setColorScheme}
            setUpdatedRow={setUpdatedRow}
            userInfo={userByAttendanceId}
            setBaseTheme={setBaseTheme}
            setCanUpdate={setCanUpdate}
            colorSchemes={colorSchemes}
            handleUpdate={handleUpdate}
            colorScheme={colorScheme}
            baseThemes={baseThemes}
            setIconSet={setIconSet}
            canUpdate={canUpdate}
            baseTheme={baseTheme}
            onBack={handleBack}
            iconSets={iconSets}
            summary={summary}
            iconSet={iconSet}
            theme={theme}




        />
    )
}

export default DeviceAttendanceReportsDetails