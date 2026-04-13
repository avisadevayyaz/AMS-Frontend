import * as XLSX from 'xlsx';
import moment from 'moment';


/**
 * Process attendance Excel file
 * @param {File} file - Excel file from biometric device
 * @returns {Promise<Object>} - { rawLogs, groupedUsers, summary }
 */

export const processAttendanceExcel = async (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const jsonData = XLSX.utils.sheet_to_json(worksheet);

                const rawLogs = normalizeExcelData(jsonData);
                const groupedUsers = groupLogsByUserId(rawLogs);
                const usersWithSummary = calculateUserSummaries(groupedUsers);
                const overallSummary = calculateOverallSummary(usersWithSummary);

                resolve({
                    rawLogs,
                    groupedUsers: usersWithSummary,
                    summary: overallSummary
                });

            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = (error) => {
            reject(error);
        };

        reader.readAsArrayBuffer(file);
    });
};


/**
 * Normalize Excel data
 * @param {Array} jsonData - Raw JSON data from Excel
 * @returns {Array} - Normalized logs
 */

const normalizeExcelData = (jsonData) => {
    return jsonData.map((row, index) => {
        const id = row.ID || row.Id || row.id || row.No || row.no || row['No.'];
        const name = row.Name || row.name || row.NAME || '';
        const dateTime = row['Date/Time'] || row.DateTime || row.datetime || row.Date || '';
        const verifyCode = row['Verify Code'] || row.VerifyCode || row.verifycode || 'Fingerprint';

        let parsedDateTime = null;
        if (dateTime) {
            parsedDateTime = moment(dateTime, [
                'DD-MM-YYYY hh:mm A',
                'DD-MM-YYYY HH:mm',
                'YYYY-MM-DD HH:mm:ss',
                'MM/DD/YYYY hh:mm A',
                'DD/MM/YYYY hh:mm A'
            ]);
        }

        return {
            id: String(id || ''),
            name: String(name || ''),
            dateTime: dateTime,
            parsedDateTime: parsedDateTime?.isValid() ? parsedDateTime.toDate() : null,
            verifyCode: String(verifyCode || 'Fingerprint'),
            originalRow: row,
            rowIndex: index
        };
    }).filter(log => log.id && log.parsedDateTime);
};


//   @param {Array} logs - Normalized logs
//   @returns {Object} - Logs grouped by user ID

const groupLogsByUserId = (logs) => {
    const grouped = {};

    logs.forEach(log => {
        if (!grouped[log.id]) {
            grouped[log.id] = {
                userId: log.id,
                name: log.name,
                logs: []
            };
        }
        grouped[log.id].logs.push(log);
    });

    Object.values(grouped).forEach(user => {
        user.logs.sort((a, b) => a.parsedDateTime - b.parsedDateTime);
    });

    return grouped;
};

/**
 * Calculate summary statistics for each user
 * @param {Object} groupedUsers - Users with their logs
 * @returns {Array} - Array of users with calculated summaries
 */
const calculateUserSummaries = (groupedUsers) => {
    return Object.values(groupedUsers).map(user => {
        const summary = calculateUserAttendanceSummary(user.logs);

        return {
            ...user,
            summary
        };
    });
};

/**
 * Calculate attendance summary for a single user
 * @param {Array} logs - User's attendance logs
 * @returns {Object} - User's attendance statistics
 */

const calculateUserAttendanceSummary = (logs) => {
    if (!logs || logs.length === 0) {
        return {
            totalDays: 0,
            totalLogs: 0,
            avgHoursPerDay: 0,
            totalHours: 0,
            punctualityRate: 0,
            lastCheckIn: null,
            dateGroups: {}
        };
    }

    const dateGroups = {};
    logs.forEach(log => {
        const date = moment(log.parsedDateTime).format('YYYY-MM-DD');
        if (!dateGroups[date]) {
            dateGroups[date] = [];
        }
        dateGroups[date].push(log);
    });

    const totalDays = Object.keys(dateGroups).length;
    const totalLogs = logs.length;

    let totalHours = 0;
    let onTimeDays = 0;
    const officeStartTime = '9:30';

    Object.values(dateGroups).forEach(dayLogs => {
        const date = moment(dayLogs[0].parsedDateTime).format('DD-MM-YYYY');

        let dayHours = 0;

        for (let i = 0; i < dayLogs.length - 1; i += 2) {
            const checkIn = moment(dayLogs[i].parsedDateTime);
            const checkOut = moment(dayLogs[i + 1].parsedDateTime);

            const pairHours = checkOut.diff(checkIn, 'hours', true);
            dayHours += pairHours;

        }

        totalHours += dayHours;
        const firstLog = moment(dayLogs[0].parsedDateTime);
        const firstLogTime = firstLog.format('HH:mm');
        if (firstLogTime <= officeStartTime) {
            onTimeDays++;
        }
    });

    const avgHoursPerDay = totalDays > 0 ? (totalHours / totalDays) : 0;
    const punctualityRate = totalDays > 0 ? ((onTimeDays / totalDays) * 100) : 0;

    const lastLog = logs[logs.length - 1];
    const lastCheckIn = lastLog ? moment(lastLog.parsedDateTime).format('DD-MM-YYYY hh:mm A') : null;

    return {
        totalDays,
        totalLogs,
        avgHoursPerDay: parseFloat(avgHoursPerDay.toFixed(1)),
        totalHours: parseFloat(totalHours.toFixed(1)),
        punctualityRate: parseFloat(punctualityRate.toFixed(0)),
        lastCheckIn,
        dateGroups,
        status: 'Active'
    };
};

/**
 * Calculate overall summary statistics
 * @param {Array} users - Array of users with summaries
 * @returns {Object} - Overall statistics
 */
const calculateOverallSummary = (users) => {
    const totalEmployees = users.length;
    const totalLogs = users.reduce((sum, user) => sum + user.summary.totalLogs, 0);
    const totalDays = users.reduce((sum, user) => sum + user.summary.totalDays, 0);
    const avgAttendance = totalEmployees > 0 ? (totalDays / totalEmployees) : 0;

    let minDate = null;
    let maxDate = null;

    users.forEach(user => {
        user.logs.forEach(log => {
            const logDate = moment(log.parsedDateTime);
            if (!minDate || logDate.isBefore(minDate)) {
                minDate = logDate;
            }
            if (!maxDate || logDate.isAfter(maxDate)) {
                maxDate = logDate;
            }
        });
    });

    const period = minDate && maxDate
        ? `${minDate.format('MMMM YYYY')}`
        : moment().format('MMMM YYYY');

    return {
        totalEmployees,
        totalLogs,
        avgAttendance: parseFloat(avgAttendance.toFixed(1)),
        period,
        dateRange: {
            start: minDate ? minDate.format('DD-MM-YYYY') : null,
            end: maxDate ? maxDate.format('DD-MM-YYYY') : null
        }
    };
};

/**
 * Export processed data to Excel
 * @param {Array} users - Users with their data
 * @param {string} filename - Output filename
 */
export const exportProcessedAttendance = (users, filename = 'processed_attendance.xlsx') => {
    const exportData = [];

    users.forEach(user => {
        user.logs.forEach(log => {
            exportData.push({
                'Employee ID': log.id,
                'Employee Name': log.name,
                'Date/Time': log.dateTime,
                'Verify Code': log.verifyCode,
                'Total Days': user.summary.totalDays,
                'Total Hours': user.summary.totalHours,
                'Avg Hours/Day': user.summary.avgHoursPerDay,
                'Punctuality %': user.summary.punctualityRate
            });
        });
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance');
    XLSX.writeFile(workbook, filename);
};

export const formatManualHours = (value) => {
    if (value == null) return '0.00';
    return typeof value === 'number' ? value.toFixed(2) : value;
};


/**
 * Process user logs into daily attendance records
 * @param {Array} logs - User's attendance logs
 * @param {Object} userInfo - User information
 * @param {string} month - Month to process (format: YYYY-MM)
 * @returns {Array} - Daily attendance records
 * @param {Array} manualAttendanceDataArray - Manual attendance data array
 */
export const processUserAttendanceLogs = (logs, userInfo, month = '2024-11', holidayDates, manualAttendanceDataArray) => {
    if (!logs || logs.length === 0) return [];


    const holidaySet = new Set(
        (holidayDates || []).map(date => moment(date).format('YYYY-MM-DD'))
    );


    const manualRecordsByDate = (manualAttendanceDataArray || []).reduce((acc, entry) => {
        if (!entry?.date) return acc;
        const dateKey = moment(entry.date, 'DD-MM-YYYY').format('YYYY-MM-DD');
        if (entry.attendance) {
            acc[dateKey] = entry.attendance;
        }
        return acc;
    }, {});


    const [year, monthNum] = month.split('-');
    const daysInMonth = moment(`${year}-${monthNum}`, 'YYYY-MM').daysInMonth();
    const attendanceRecords = [];

    const logsByDate = {};
    logs.forEach(log => {
        if (!log.parsedDateTime) return;
        const date = moment(log.parsedDateTime).format('YYYY-MM-DD');
        if (!logsByDate[date]) {
            logsByDate[date] = [];
        }
        logsByDate[date].push(log);
    });

    for (let day = 1; day <= daysInMonth; day++) {
        const date = moment(`${year}-${monthNum}-${day}`, 'YYYY-MM-D');
        const dateFormatted = date.format('DD-MM-YYYY');
        const dayName = date.format('dddd');
        const dateKey = date.format('YYYY-MM-DD');

        const manualRecord = manualRecordsByDate[dateKey];

        if (manualRecord && manualRecord?.user?.attendanceId == userInfo.userId) {
            attendanceRecords.push({
                id: `${userInfo.userId}-${day}`,
                attendanceId: userInfo.userId,
                name: manualRecord.name || userInfo.name,
                date: dateFormatted,
                day: dayName,
                checkIn: manualRecord.checkIn || null,
                checkOut: manualRecord.checkOut || null,
                breakIn: manualRecord.breakIn || null,
                breakOut: manualRecord.breakOut || null,
                tempBreaks: manualRecord.tempBreaks || [],
                totalHours: formatManualHours(manualRecord.totalHours),
                workingHours: formatManualHours(manualRecord.workingHours),
                status: manualRecord.status || 'Manual',
                isManual: true
            });
            continue;
        }


        if (holidaySet.has(dateKey)) {
            attendanceRecords.push({
                id: `${userInfo.userId}-${day}`,
                attendanceId: userInfo.userId,
                name: userInfo.name,
                date: dateFormatted,
                day: dayName,
                checkIn: null,
                checkOut: null,
                breakIn: null,
                breakOut: null,
                tempBreaks: [],
                totalHours: 0,
                workingHours: 0,
                status: 'Holiday',
                isManual: false
            });
            continue;
        }



        if (dayName === 'Saturday' || dayName === 'Sunday') {
            attendanceRecords.push({
                id: `${userInfo.userId}-${day}`,
                attendanceId: userInfo.userId,
                name: userInfo.name,
                date: dateFormatted,
                day: dayName,
                checkIn: null,
                checkOut: null,
                breakIn: null,
                breakOut: null,
                tempBreaks: [],
                totalHours: 0,
                workingHours: 0,
                status: 'Weekend',
                isManual: false

            });
            continue;
        }

        const dayLogs = logsByDate[dateKey] || [];

        if (dayLogs.length === 0) {
            attendanceRecords.push({
                id: `${userInfo.userId}-${day}`,
                attendanceId: userInfo.userId,
                name: userInfo.name,
                date: dateFormatted,
                day: dayName,
                checkIn: null,
                checkOut: null,
                breakIn: null,
                breakOut: null,
                tempBreaks: [],
                totalHours: 0,
                workingHours: 0,
                status: 'Absent',
                isManual: false

            });
            continue;
        }

        const sortedLogs = [...dayLogs].sort((a, b) =>
            moment(a.parsedDateTime) - moment(b.parsedDateTime)
        );

        console.log("sortedLogs...", sortedLogs)

        const isOddLogs = sortedLogs.length % 2 !== 0;
        const needsManualReview = isOddLogs;

        const checkIn = sortedLogs[0];
        const checkOut = sortedLogs[sortedLogs.length - 1];


        if (sortedLogs.length === 2) {
            const checkInTime = moment(checkIn.parsedDateTime);
            const checkOutTime = moment(checkOut.parsedDateTime);
            const totalMinutes = checkOutTime.diff(checkInTime, 'minutes');

            attendanceRecords.push({
                id: `${userInfo.userId}-${day}`,
                attendanceId: userInfo.userId,
                name: userInfo.name,
                date: dateFormatted,
                day: dayName,
                checkIn: checkInTime.format('h:mm A'),
                checkOut: checkOutTime.format('h:mm A'),
                breakIn: null,
                breakOut: null,
                tempBreaks: [],
                totalHours: (totalMinutes / 60).toFixed(2),
                workingHours: (totalMinutes / 60).toFixed(2),
                status: 'Present',
                isManual: false,
                needsManualReview: needsManualReview
            });
            continue;
        }

        let lunchBreakOut = null;
        let lunchBreakIn = null;

        // Track which log indices are used (checkIn, checkOut, lunch breaks)
        const usedIndices = new Set([0, sortedLogs.length - 1]); // Mark checkIn and checkOut as used

        // Find lunch break logs (between 12-15 hours)
        for (let i = 1; i < sortedLogs.length - 1; i++) {
            const logTime = moment(sortedLogs[i].parsedDateTime);
            const hour = logTime.hour();

            // Check if log is between 12 PM (12:00) and 3 PM (15:00)
            if (hour >= 12 && hour <= 15) {
                if (!lunchBreakOut) {
                    // First log in 12-15 range = breakOut
                    lunchBreakOut = sortedLogs[i];
                    usedIndices.add(i);
                } else if (!lunchBreakIn) {
                    // Second log in 12-15 range = breakIn
                    lunchBreakIn = sortedLogs[i];
                    usedIndices.add(i);
                    break; // Found both, exit loop
                }
            }
        }

        // Process temp breaks from remaining logs
        // Get all logs that are NOT checkIn, checkOut, or lunch break
        const tempBreaks = [];
        const remainingLogs = sortedLogs
            .map((log, index) => ({ log, index }))
            .filter(({ index }) => !usedIndices.has(index));

        // Pair consecutive remaining logs as temp breaks
        for (let i = 0; i < remainingLogs.length - 1; i += 2) {
            const breakOutLog = remainingLogs[i].log;
            const breakInLog = remainingLogs[i + 1]?.log;

            if (breakInLog) {
                const breakOutTime = moment(breakOutLog.parsedDateTime);
                const breakInTime = moment(breakInLog.parsedDateTime);
                const duration = breakInTime.diff(breakOutTime, 'minutes');

                tempBreaks.push({
                    breakOut: breakOutTime.format('h:mm A'),
                    breakIn: breakInTime.format('h:mm A'),
                    duration: duration
                });
            }
        }


        if (remainingLogs.length % 2 !== 0) {
            const lastLog = remainingLogs[remainingLogs.length - 1].log;
            const breakOutTime = moment(lastLog.parsedDateTime);

            tempBreaks.push({
                breakOut: breakOutTime.format('h:mm A'),
                breakIn: null,
                duration: null
            });
        }

        const checkInTime = moment(checkIn.parsedDateTime);
        const checkOutTime = moment(checkOut.parsedDateTime);

        const totalMinutes = checkOutTime.diff(checkInTime, 'minutes');
        const lunchBreakMinutes = lunchBreakOut && lunchBreakIn
            ? moment(lunchBreakIn.parsedDateTime).diff(moment(lunchBreakOut.parsedDateTime), 'minutes')
            : 0;

        const tempBreakMinutes = tempBreaks.reduce((sum, br) => sum + br.duration, 0);
        const workingMinutes = totalMinutes - lunchBreakMinutes - tempBreakMinutes;

        attendanceRecords.push({
            id: `${userInfo.userId}-${day}`,
            attendanceId: userInfo.userId,
            name: userInfo.name,
            date: dateFormatted,
            day: dayName,
            checkIn: checkInTime.format('h:mm A'),
            checkOut: checkOutTime.format('h:mm A'),
            breakIn: lunchBreakIn ? moment(lunchBreakIn.parsedDateTime).format('h:mm A') : null,
            breakOut: lunchBreakOut ? moment(lunchBreakOut.parsedDateTime).format('h:mm A') : null,
            tempBreaks: tempBreaks,
            totalHours: (totalMinutes / 60).toFixed(2),
            workingHours: (workingMinutes / 60).toFixed(2),
            status: 'Present',
            isManual: false,
            needsManualReview: needsManualReview
        });
    }

    return attendanceRecords;
};


/**
 * Detect month from logs
 * @param {Array} logs - Attendance logs
 * @returns {string} - Month in format YYYY-MM (e.g., '2024-10')
 */
export const detectMonthFromLogs = (logs) => {
    if (!logs || logs.length === 0) {
        return moment().format('YYYY-MM');
    }

    const dates = logs
        .filter(log => log.parsedDateTime)
        .map(log => moment(log.parsedDateTime));

    if (dates.length === 0) {
        return moment().format('YYYY-MM');
    }

    const minDate = moment.min(dates);
    const maxDate = moment.max(dates);

    if (minDate.format('YYYY-MM') === maxDate.format('YYYY-MM')) {
        return minDate.format('YYYY-MM');
    }

    const monthCounts = {};
    dates.forEach(date => {
        const month = date.format('YYYY-MM');
        monthCounts[month] = (monthCounts[month] || 0) + 1;
    });

    const mostCommonMonth = Object.keys(monthCounts).reduce((a, b) =>
        monthCounts[a] > monthCounts[b] ? a : b
    );

    return mostCommonMonth;
};


/**
 * Export user attendance data to Excel
 * @param {Array} attendanceData - Attendance data
 * @param {Object} userInfo - User information
 * @param {Object} monthlySummary - Monthly summary
 * @param {string} month - Month in format YYYY-MM
 * @param {string} filename - Output filename
 * @returns {string} - Export filename
 */
export const exportUserAttendanceData = (attendanceData, userInfo, monthlySummary, month, filename = null) => {
    if (!attendanceData || attendanceData.length === 0) {
        console.warn('No attendance data to export');
        return;
    }

    const monthDisplay = moment(month, 'YYYY-MM').format('MMMM YYYY');

    const exportData = attendanceData.map(row => {
        let tempBreaksText = 'N/A';
        if (row.tempBreaks && row.tempBreaks.length > 0) {
            tempBreaksText = row.tempBreaks.map(breakItem =>
                `${breakItem.breakOut || ''} - ${breakItem.breakIn || ''} (${breakItem.duration || 0} min)`
            ).join('; ');
        }

        return {
            'Date': row.date || '',
            'Day': row.day || '',
            'Check In': row.checkIn || '',
            'Check Out': row.checkOut || '',
            'Break In': row.breakIn || '',
            'Break Out': row.breakOut || '',
            'Temp Breaks': tempBreaksText,
            'Total Hours': row.totalHours || '0.00',
            'Working Hours': row.workingHours || '0.00',
            'Status': row.status || ''
        };
    });

    const workbook = XLSX.utils.book_new();

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const columnWidths = [
        { wch: 12 }, // Date
        { wch: 10 }, // Day
        { wch: 10 }, // Check In
        { wch: 10 }, // Check Out
        { wch: 10 }, // Break In
        { wch: 10 }, // Break Out
        { wch: 40 }, // Temp Breaks
        { wch: 12 }, // Total Hours
        { wch: 13 }, // Working Hours
        { wch: 10 }  // Status
    ];
    worksheet['!cols'] = columnWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Daily Attendance');

    const summaryData = [
        { 'Metric': 'Employee ID', 'Value': userInfo?.id || '' },
        { 'Metric': 'Employee Name', 'Value': userInfo?.name || '' },
        { 'Metric': 'Month', 'Value': monthDisplay },
        { 'Metric': '', 'Value': '' },
        { 'Metric': 'Total Days', 'Value': monthlySummary?.totalDays || 0 },
        { 'Metric': 'Working Days', 'Value': monthlySummary?.workingDays || 0 },
        { 'Metric': 'Present Days', 'Value': monthlySummary?.presentDays || 0 },
        { 'Metric': 'Absent Days', 'Value': monthlySummary?.absentDays || 0 },
        { 'Metric': 'Leave Days', 'Value': monthlySummary?.leaveDays || 0 },
        { 'Metric': 'Weekend Days', 'Value': monthlySummary?.weekendDays || 0 },
        { 'Metric': '', 'Value': '' },
        { 'Metric': 'Total Working Hours', 'Value': monthlySummary?.totalWorkingHours || '0.0' },
        { 'Metric': 'Average Hours/Day', 'Value': monthlySummary?.avgHours || '0.0' }
    ];

    const summaryWorksheet = XLSX.utils.json_to_sheet(summaryData);
    summaryWorksheet['!cols'] = [{ wch: 20 }, { wch: 15 }];
    XLSX.utils.book_append_sheet(workbook, summaryWorksheet, 'Summary');

    const exportFilename = filename || `${userInfo?.name || 'Employee'}_Attendance_${monthDisplay.replace(' ', '_')}_${moment().format('YYYYMMDD_HHmmss')}.xlsx`;

    XLSX.writeFile(workbook, exportFilename);

    return exportFilename;
};


const attendanceData = [
    {
        breakIn: null,
        breakOut: null,
        checkIn: null,
        checkOut: null,
        date: '01-11-2025',
        day: 'Saturday',
        employeeId: '3',
        id: '3-1',
        name: 'Ali',
        status: 'Weekend',
        tempBreaks: [],
        totalHours: 0,
        workingHours: 0,
    },
    {
        breakIn: null,
        breakOut: null,
        checkIn: null,
        checkOut: null,
        date: '02-11-2025',
        day: 'Sunday',
        employeeId: '3',
        id: '3-2',
        name: 'Ali',
        status: 'Weekend',
        tempBreaks: [],
        totalHours: 0,
        workingHours: 0,
    },

    {
        breakIn: null,
        breakOut: null,
        checkIn: '08:30',
        checkOut: '17:00',
        date: '03-11-2025',
        day: 'Monday',
        employeeId: '3',
        id: '3-3',
        name: 'Ali',
        status: 'Present',
        tempBreaks: [],
        totalHours: '8.50',
        workingHours: '8.50',
    },

    {
        breakIn: "18:00",
        breakOut: "12:06",
        checkIn: '08:30',
        checkOut: '18:00',
        date: '04-11-2025',
        day: 'Tuesday',
        employeeId: '3',
        id: '3-4',
        name: 'Ali',
        status: 'Present',
        tempBreaks: [],
        totalHours: '9.50',
        workingHours: '3.60',
    },
    {
        breakIn: null,
        breakOut: null,
        checkIn: "08:30",
        checkOut: "18:00",
        date: '05-11-2025',
        day: 'Wednesday',
        employeeId: '3',
        id: '3-5',
        name: 'Ali',
        status: 'Present',
        tempBreaks: [],
        totalHours: '10.00',
        workingHours: '10.00',
    },

    {
        breakIn: null,
        breakOut: null,
        checkIn: "08:30",
        checkOut: "18:00",
        date: '06-11-2025',
        day: 'Thursday',
        employeeId: '3',
        id: '3-6',
        name: 'Ali',
        status: 'Present',
        totalHours: '10.00',
        workingHours: '10.00',
    },

    {
        breakIn: "14:26",
        breakOut: "12:39",
        checkIn: "08:30",
        checkOut: "18:00",
        date: '07-11-2025',
        day: 'Friday',
        employeeId: '3',
        tempBreaks: [
            { breakOut: '15:15', breakIn: '16:39', duration: 84 }
        ],
        id: '3-7',
        name: 'Ali',
        status: 'Present',
        totalHours: '10.00',
        workingHours: '10.00',
    },

];