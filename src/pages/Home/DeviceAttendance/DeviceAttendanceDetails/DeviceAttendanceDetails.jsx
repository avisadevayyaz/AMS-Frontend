import { selectAddDeviceAttendanceLoader, selectAdmin, selectGetUserByAttendanceId, selectGetUserByAttendanceIdLoader, selectGroupedUsers, selectMonthlyHolidayDetail, selectUserPunch, selectUserPunchLoader } from '../../../../selectors/selectors';
import DeviceAttendanceDetailsScreen from '../../../../components/screens/HomeScreens/DeviceAttendanceScreen/DeviceAttendanceDetailsScreen/DeviceAttendanceDetailsScreen';
import { detectMonthFromLogs, exportUserAttendanceData, processUserAttendanceLogs } from '../../../../utils/attendance_processing';
import { getUserByAttendanceId, importDeviceAttendance, updateUserAttendance, updateUserAttendanceRow } from '../redux/action';
import { showErrorToast, showSuccessToast } from '../../../../utils/toastUtils';
import { baseThemes, colorSchemes, iconSets } from '../../../../utils/utils';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getMonthlyHolidays } from '../../Holidays/redux/action';
import { getUserPunch } from '../../Attendance/redux/action';
import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';

const DeviceAttendanceDetails = () => {

    const getUserByAttendanceIdLoader = useSelector(selectGetUserByAttendanceIdLoader);
    const addDeviceAttendanceLoader = useSelector(selectAddDeviceAttendanceLoader);
    const manualAttendanceDataLoader = useSelector(selectUserPunchLoader);
    const monthlyAttendanceData = useSelector(selectMonthlyHolidayDetail);
    const userByAttendanceId = useSelector(selectGetUserByAttendanceId);
    const [colorScheme, setColorScheme] = useState(colorSchemes[0]);
    const [monthlySummary, setMonthlySummary] = useState(null);
    const [baseTheme, setBaseTheme] = useState(baseThemes[0]);
    const manualAttendanceData = useSelector(selectUserPunch);
    const [attendanceData, setAttendanceData] = useState([]);
    const holidayDates = monthlyAttendanceData?.dates || [];
    const groupedUsers = useSelector(selectGroupedUsers);
    const [iconSet, setIconSet] = useState(iconSets[0]);
    const databaseUserData = userByAttendanceId?.user;
    const [userInfo, setUserInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const admin = useSelector(selectAdmin)
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { id } = useParams();
    const today = new Date()

    const routeState = location.state || {};
    const userData = routeState.userData || null;
    const allLogs = routeState.allLogs || [];
    const selectedMonth = detectMonthFromLogs(allLogs);
    const routeUserData = location.state?.userData || null;
    const sourceUserData = databaseUserData || routeUserData;
    const month = moment(selectedMonth).month() + 1;
    const year = moment(selectedMonth).year()
    const day = today.getDate();
    const formattedDate = `${day}-${month}-${year}`;

console.log(month,"month")
    useEffect(() => {
        if (!admin?._id || !month || !year || !formattedDate) return;

        const payload1 = {
            month: month,
            year: year

        }
        const payload2 = {
            attendanceId: id,
            isToday: "false",
            date: formattedDate,
        }
        dispatch(getUserPunch(payload2))
        dispatch(getMonthlyHolidays(payload1))
    }, [dispatch, id]);

    useEffect(() => {
        dispatch(getUserByAttendanceId({
                  id: Number(id),
                  year: year,
                  month: month,
              }));
    }, [id,year,month, dispatch, addDeviceAttendanceLoader])

    const manualAttendanceDataArray = useMemo(() => {
        if (!manualAttendanceData?.data) return [];
        return manualAttendanceData.data.filter(
            entry => entry?.attendance?.user?.attendanceId == Number(userData?.userId)
        );
    }, [manualAttendanceData, userData?.userId]);

    const manualAttendanceReady = !manualAttendanceDataLoader && Number(manualAttendanceData?.requestedAttendanceId) === Number(userData?.userId);
    const manualAttendanceErrored = manualAttendanceData?.status == "error" && Number(manualAttendanceData?.requestedAttendanceId) === Number(userData?.userId);;

    useEffect(() => {
        if (!userData || allLogs.length === 0) {
            navigate('/device/attendance/summary');
            return;
        }

        if (!manualAttendanceReady && !manualAttendanceErrored) {
            return;
        } else {
            loadUserAttendanceData();

        }
    }, [
        id,
        selectedMonth,
        userData,
        sourceUserData,
        manualAttendanceReady,
        manualAttendanceData?.data,
    ]);

    const loadUserAttendanceData = () => {
        setLoading(true);

        const processedUserInfo = {
            id: sourceUserData?.attendanceId || '1',
            name: sourceUserData?.name || '1',
            email: sourceUserData?.email,
            department: sourceUserData?.departmentId?.name || '1',
            designation: sourceUserData?.position || '1',
            profileUrl: sourceUserData?.profileUrl || '/src/assets/images/faces/1.jpg',
            joiningDate: sourceUserData?.hireDate || moment().format('DD-MM-YYYY'),
            month: selectedMonth,
        };

        const userFromRedux = groupedUsers.find(u => String(u.userId) === String(userData.userId));
        if (userFromRedux?.monthlyData?.[selectedMonth]) {
            const monthlyData = userFromRedux.monthlyData[selectedMonth];
            setUserInfo(processedUserInfo);
            setAttendanceData(monthlyData.processedAttendanceData);
            setMonthlySummary(monthlyData.monthlySummary);
            setLoading(false);
            return;
        }

        const userLogs = allLogs.filter(log =>
            String(log.id) === String(userData.userId)
        );

        const processedAttendance = processUserAttendanceLogs(
            userLogs,
            {
                userId: userData.userId,
                name: userData.name
            },
            selectedMonth,
            holidayDates,
            manualAttendanceDataArray,
        );

        const summary = calculateMonthlySummary(processedAttendance);
        setUserInfo(processedUserInfo);
        setAttendanceData(processedAttendance);
        setMonthlySummary(summary);

        if (userFromRedux) {
            dispatch(updateUserAttendance(userData.userId, selectedMonth, processedAttendance, summary));
        }
        setLoading(false);
    };

    const calculateMonthlySummary = (data) => {
        const totalDays = data.length;
        const workingDays = data.filter(d => d.status !== 'Weekend').length;
        const presentDays = data.filter(d => d.status === 'Present').length;
        const leaveDays = data.filter(d => d.status === 'Leave').length;
        const absentDays = data.filter(d => d.status === 'Absent').length;
        const weekendDays = data.filter(d => d.status === 'Weekend').length;

        const totalWorkingHours = data.reduce((sum, d) => sum + parseFloat(d.workingHours || 0), 0);
        const avgHours = presentDays > 0 ? (totalWorkingHours / presentDays).toFixed(1) : 0;

        return {
            totalDays,
            workingDays,
            presentDays,
            leaveDays,
            absentDays,
            weekendDays,
            totalWorkingHours: totalWorkingHours.toFixed(1),
            avgHours
        };
    };

    const handleCellValueChanged = (params) => {

        const updatedData = [...attendanceData];
        const index = updatedData.findIndex(row => row.id === params.data.id);

        if (index !== -1) {
            updatedData[index] = params.data;

            const row = updatedData[index];
            if (row.checkIn && row.checkOut) {
                const recalculated = recalculateHours(row);
                updatedData[index] = recalculated;
            }

            setAttendanceData(updatedData);

            const newSummary = calculateMonthlySummary(updatedData);
            setMonthlySummary(newSummary);
            updateReduxAttendance(id, updatedData[index], newSummary);
        }
    };

    const updateReduxAttendance = (userId = id, updatedRow, summary) => {
        const userFromRedux = groupedUsers.find(u => String(u.userId) === String(userId));
        if (userFromRedux) {
            dispatch(updateUserAttendanceRow(userId, selectedMonth, updatedRow.id, updatedRow, summary));
        }
    };

    const recalculateHours = (row) => {
        if (!row.checkIn || !row.checkOut) return row;

        const checkIn = moment(row.checkIn, 'h:mm A');
        const checkOut = moment(row.checkOut, 'h:mm A');
        const breakIn = row.breakIn ? moment(row.breakIn, 'h:mm A') : null;
        const breakOut = row.breakOut ? moment(row.breakOut, 'h:mm A') : null;

        const totalMinutes = checkOut.diff(checkIn, 'minutes');
        const lunchBreakMinutes = breakIn && breakOut
            ? breakIn.diff(breakOut, 'minutes')
            : 0;

        const tempBreakMinutes = (row.tempBreaks || []).reduce((sum, br) => {
            return sum + (br.duration || 0);
        }, 0);

        const workingMinutes = totalMinutes - lunchBreakMinutes - tempBreakMinutes;

        return {
            ...row,
            totalHours: (totalMinutes / 60).toFixed(2),
            workingHours: (workingMinutes / 60).toFixed(2)
        };
    };

    const handleBack = () => {
        navigate('/device/attendance/summary');
    };

    const handleExport = () => {
        if (!attendanceData || attendanceData.length === 0) {
            showErrorToast('No attendance data to export');
            return;
        }

        try {
            const exportedFilename = exportUserAttendanceData(
                attendanceData,
                userInfo,
                monthlySummary,
                selectedMonth
            );

            if (exportedFilename) {
                showSuccessToast(`Attendance data exported successfully as ${exportedFilename}`);
            }
        } catch (error) {
            showErrorToast('Failed to export attendance data');
        }
    };

    const handleSave = async () => {
        try {
            const payload = {
                attendanceData: attendanceData,
            }

            await dispatch(importDeviceAttendance(payload));
            showSuccessToast('Attendance data saved successfully');

        } catch (error) {
            showErrorToast(error || error?.response?.data?.message || 'Failed to save attendance data');
        }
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

    const handleTempBreaksSave = (originalRowData, updatedBreaks) => {
        const updatedData = [...attendanceData];

        const index = updatedData.findIndex(row => row.id === originalRowData.id);

        if (index !== -1) {
            const row = { ...updatedData[index] };
            row.tempBreaks = updatedBreaks;

            const recalculated = recalculateHours(row);
            updatedData[index] = recalculated;

            setAttendanceData(updatedData);

            const newSummary = calculateMonthlySummary(updatedData);
            setMonthlySummary(newSummary);
            updateReduxAttendance(id, recalculated, newSummary);
        }
    };

    return (
        <DeviceAttendanceDetailsScreen
            loader={getUserByAttendanceIdLoader || manualAttendanceDataLoader || loading}
            handleTempBreaksSave={handleTempBreaksSave}
            onCellValueChanged={handleCellValueChanged}
            attendanceData={attendanceData}
            setColorScheme={setColorScheme}
            monthlySummary={monthlySummary}
            selectedMonth={selectedMonth}
            colorSchemes={colorSchemes}
            setBaseTheme={setBaseTheme}
            colorScheme={colorScheme}
            onExport={handleExport}
            baseThemes={baseThemes}
            setIconSet={setIconSet}
            baseTheme={baseTheme}
            onBack={handleBack}
            onSave={handleSave}
            userInfo={userInfo}
            iconSets={iconSets}
            loading={loading}
            iconSet={iconSet}
            theme={theme}

        />
    );
};

export default DeviceAttendanceDetails;