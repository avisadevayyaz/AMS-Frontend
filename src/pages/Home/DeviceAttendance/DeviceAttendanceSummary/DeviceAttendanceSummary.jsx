import DeviceAttendanceSummaryScreen from '../../../../components/screens/HomeScreens/DeviceAttendanceScreen/DeviceAttendanceSummaryScreen/DeviceAttendanceSummaryScreen';
import { clearDeviceAttendance, setDeviceAttendanceLogs, setGroupedUsers, setOverallSummary, setSearchTermAction } from '../redux/action';
import { selectAttendanceLogs, selectGroupedUsers, selectOverallSummary, selectSearchTerm } from '../../../../selectors/selectors';
import { showErrorToast, showInfoToast, showSuccessToast, showWarningToast } from '../../../../utils/toastUtils';
import { processAttendanceExcel, exportProcessedAttendance } from '../../../../utils/attendance_processing';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react';

const DeviceAttendanceSummary = () => {

    const attendanceLogs = useSelector(selectAttendanceLogs);
    const overallSummary = useSelector(selectOverallSummary);
    const groupedUsers = useSelector(selectGroupedUsers);
    const reduxSearchTerm = useSelector(selectSearchTerm);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState(reduxSearchTerm);

    useEffect(() => {
        if (reduxSearchTerm !== searchTerm) {
            setSearchTerm(reduxSearchTerm);
        }
    }, [reduxSearchTerm]);

    useEffect(() => {
        dispatch(setSearchTermAction(searchTerm));
    }, [searchTerm, dispatch]);

    const handleFileUpload = async (file) => {
        if (!file) {
            showErrorToast("Please select a file");
            return;
        }

        const fileExtension = file.name.split('.').pop().toLowerCase();
        if (!['xlsx', 'xls'].includes(fileExtension)) {
            showErrorToast("Please upload a valid Excel file (.xlsx or .xls)");

            return;
        }

        setLoading(true);

        try {
            const result = await processAttendanceExcel(file);

            console.log("result", result);

            dispatch(setDeviceAttendanceLogs(result.rawLogs));
            dispatch(setGroupedUsers(result.groupedUsers));
            dispatch(setOverallSummary(result.summary));

            showSuccessToast(`Successfully processed ${result.groupedUsers.length} employees with ${result.rawLogs.length} logs`);

        } catch (error) {
            showErrorToast('Failed to process Excel file. Please check the file format.');
        } finally {
            setLoading(false);
        }
    };

    const handleExport = () => {
        if (groupedUsers.length === 0) {
            showWarningToast('No data to export. Please upload an Excel file first.');
            return;
        }

        try {
            const filename = `attendance_export_${new Date().getTime()}.xlsx`;
            exportProcessedAttendance(groupedUsers, filename);
            showSuccessToast('Data exported successfully!');
        } catch (error) {
            showErrorToast('Failed to export data');
        }
    };

    const handleRefresh = () => {
        dispatch(clearDeviceAttendance());
        setSearchTerm('');
        showInfoToast('Data cleared. Upload a new file to process.');
    };

    return (
        <DeviceAttendanceSummaryScreen
            onFileUpload={handleFileUpload}
            attendanceLogs={attendanceLogs}
            overallSummary={overallSummary}
            setSearchTerm={setSearchTerm}
            groupedUsers={groupedUsers}
            onRefresh={handleRefresh}
            searchTerm={searchTerm}
            onExport={handleExport}
            loading={loading}
        />
    );
};

export default DeviceAttendanceSummary;