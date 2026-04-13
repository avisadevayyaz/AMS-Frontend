import Pageheader from '../../../../pageheader/pageheader';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import React from 'react';

const DeviceAttendanceSummaryScreen = ({
    overallSummary = null,
    groupedUsers = [],
    loading = false,
    attendanceLogs,
    setSearchTerm,
    onFileUpload,
    searchTerm,
    onRefresh,
    onExport,
}
) => {

    const selectedMonth = overallSummary?.period || moment().format('MMMM YYYY');
    const totalEmployees = overallSummary?.totalEmployees || 0;
    const avgAttendance = overallSummary?.avgAttendance || 0;
    const totalLogs = overallSummary?.totalLogs || 0;
    const navigate = useNavigate();


    const handleCardClick = (user) => {
        const fullUserData = groupedUsers.find(u => u.userId === user.id);
        navigate(`/device/attendance/details/${user.id}`, {
            state: {
                userData: fullUserData,
                allLogs: attendanceLogs,
            }
        });


    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            onFileUpload && onFileUpload(file);
        }
    };

    const users = groupedUsers
        .filter(user => user.userId !== "1" && user.userId !== "2")
        .map(user => ({
            id: user.userId,
            name: user.name,
            profileUrl: '/src/assets/images/faces/1.jpg',
            totalDays: user.summary.totalDays,
            totalLogs: user.summary.totalLogs,
            avgHoursPerDay: user.summary.avgHoursPerDay,
            status: user.summary.status,
            lastCheckIn: user.summary.lastCheckIn,
            punctualityRate: user.summary.punctualityRate
        }));

    const filteredUsers = users.filter(user => {
        // if (user.id === "1" || user.id === "2") {
        //     return false;
        // }
        const searchLower = searchTerm.toLowerCase().trim();
        if (!searchLower) return true;

        return (
            user.name.toLowerCase().includes(searchLower) ||
            user.id.toString().includes(searchLower)
        );
    });


    console.log("filteredUsers...", filteredUsers)



    return (
        <>
            <Pageheader
                title="Device Attendance Summary"
                heading="Device Attendance"
                active="Summary"
            />

            <div className="row">
                <div className="col-xl-12">
                    <div className="card custom-card bg-primary-gradient" style={{
                        border: 'none'
                    }}>
                        <div className="card-body p-4">
                            <div className="row align-items-center">
                                <div className="col-lg-8">
                                    <div className="d-flex align-items-center text-white">
                                        <div className="me-4">
                                            <span className="avatar avatar-xl bg-white-transparent">
                                                <i className="bi bi-cloud-upload fs-3"></i>
                                            </span>
                                        </div>
                                        <div>
                                            <h5 className="text-white mb-2">Upload Biometric Attendance Data</h5>
                                            <p className="mb-0 opacity-75">Upload Excel file from your biometric device to process attendance logs</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                                    <label className="btn btn-light btn-wave waves-effect waves-light px-4">
                                        <i className="bi bi-upload me-2"></i>
                                        Choose Excel File
                                        <input
                                            type="file"
                                            accept=".xlsx,.xls"
                                            onChange={handleFileChange}
                                            style={{ display: 'none' }}
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="card custom-card overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-top justify-content-between">
                                <div className="flex-fill">
                                    <p className="fw-semibold mb-1 text-muted">Total Employees</p>
                                    <h3 className="mb-0">{totalEmployees}</h3>
                                    <span className="fs-12 text-success">
                                        <i className="bi bi-arrow-up-right me-1"></i>Active
                                    </span>
                                </div>
                                <div className="ms-2">
                                    <span className="avatar avatar-md bg-primary-transparent">
                                        <i className="bi bi-people fs-4"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="card custom-card overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-top justify-content-between">
                                <div className="flex-fill">
                                    <p className="fw-semibold mb-1 text-muted">Total Logs</p>
                                    <h3 className="mb-0">{totalLogs}</h3>
                                    <span className="fs-12 text-info">
                                        <i className="bi bi-fingerprint me-1"></i>Fingerprint
                                    </span>
                                </div>
                                <div className="ms-2">
                                    <span className="avatar avatar-md bg-secondary-transparent">
                                        <i className="bi bi-clock-history fs-4"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="card custom-card overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-top justify-content-between">
                                <div className="flex-fill">
                                    <p className="fw-semibold mb-1 text-muted">Avg Attendance</p>
                                    <h3 className="mb-0">{avgAttendance} Days</h3>
                                    <span className="fs-12 text-success">
                                        <i className="bi bi-calendar-check me-1"></i>This Month
                                    </span>
                                </div>
                                <div className="ms-2">
                                    <span className="avatar avatar-md bg-success-transparent">
                                        <i className="bi bi-graph-up-arrow fs-4"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="card custom-card overflow-hidden">
                        <div className="card-body">
                            <div className="d-flex align-items-top justify-content-between">
                                <div className="flex-fill">
                                    <p className="fw-semibold mb-1 text-muted">Period</p>
                                    <h3 className="mb-0 fs-4">{selectedMonth}</h3>
                                    <span className="fs-12 text-warning">
                                        <i className="bi bi-calendar3 me-1"></i>Current
                                    </span>
                                </div>
                                <div className="ms-2">
                                    <span className="avatar avatar-md bg-warning-transparent">
                                        <i className="bi bi-calendar-month fs-4"></i>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-xl-12">
                    <div className="card custom-card">
                        <div className="card-body p-3">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="input-group">
                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-search"></i>
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search by name or ID..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="col-lg-6 text-lg-end mt-2 mt-lg-0">
                                    <button
                                        className="btn btn-primary btn-sm me-2"
                                        disabled={groupedUsers.length == 0}
                                        onClick={() => onExport()}
                                    >
                                        <i className="bi bi-download me-1"></i>Export All
                                    </button>
                                    <button
                                        disabled={groupedUsers.length == 0}
                                        className="btn btn-primary btn-sm"
                                        onClick={() => onRefresh()}
                                    >
                                        <i className="bi bi-arrow-clockwise me-1"></i>Refresh
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-xl-12">
                    <div className="card custom-card">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h6 className="card-title mb-0">
                                <i className="bi bi-people-fill me-2"></i>
                                Employee Attendance Overview
                            </h6>
                            <span className="badge bg-primary-transparent">
                                {filteredUsers?.length} Employees
                            </span>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                {filteredUsers?.map((user) => (
                                    <div key={user.id} className="col-xl-4 col-lg-6 col-md-6 mb-4">
                                        <div
                                            className="card custom-card border shadow-sm hover-card"
                                            style={{
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onClick={() => handleCardClick(user)}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = 'translateY(-5px)';
                                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '';
                                            }}
                                        >
                                            <div className="card-body">
                                                {/* Header with Profile */}
                                                <div className="d-flex align-items-center mb-3">
                                                    <div className="me-3">
                                                        <span className="avatar avatar-lg avatar-rounded">
                                                            <img src={user.profileUrl} alt={user.name} />
                                                        </span>
                                                    </div>
                                                    <div className="flex-fill">
                                                        <h6 className="mb-1 fw-semibold">{user.name}</h6>
                                                        <p className="mb-0 text-muted fs-12">
                                                            <i className="bi bi-hash me-1"></i>
                                                            ID: {user.id}
                                                        </p>
                                                        <span className={`badge bg-${user.status === 'Active' ? 'success' : 'danger'}-transparent fs-10`}>
                                                            {user.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Stats Grid */}
                                                <div className="row g-2 mb-3">
                                                    <div className="col-6">
                                                        <div className="p-2 bg-light rounded text-center">
                                                            <p className="mb-0 text-muted fs-11">Days Present</p>
                                                            <h6 className="mb-0 fw-semibold text-primary">{user.totalDays}</h6>
                                                        </div>
                                                    </div>
                                                    <div className="col-6">
                                                        <div className="p-2 bg-light rounded text-center">
                                                            <p className="mb-0 text-muted fs-11">Total Logs</p>
                                                            <h6 className="mb-0 fw-semibold text-secondary">{user.totalLogs}</h6>
                                                        </div>
                                                    </div>
                                                    <div className="col-6">
                                                        <div className="p-2 bg-light rounded text-center">
                                                            <p className="mb-0 text-muted fs-11">Avg Hours</p>
                                                            <h6 className="mb-0 fw-semibold text-success">{user.avgHoursPerDay}h</h6>
                                                        </div>
                                                    </div>
                                                    <div className="col-6">
                                                        <div className="p-2 bg-light rounded text-center">
                                                            <p className="mb-0 text-muted fs-11">Punctuality</p>
                                                            <h6 className="mb-0 fw-semibold text-info">{user.punctualityRate}%</h6>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Progress Bar */}
                                                <div className="mb-3">
                                                    <div className="d-flex justify-content-between mb-1">
                                                        <span className="fs-11 text-muted">Attendance Rate</span>
                                                        <span className="fs-11 fw-semibold">{user.punctualityRate}%</span>
                                                    </div>
                                                    <div className="progress" style={{ height: '6px' }}>
                                                        <div
                                                            className={`progress-bar bg-${user.punctualityRate >= 90 ? 'success' : user.punctualityRate >= 75 ? 'warning' : 'danger'}`}
                                                            style={{ width: `${user.punctualityRate}%` }}
                                                        ></div>
                                                    </div>
                                                </div>

                                                {/* Last Check-in */}
                                                <div className="d-flex align-items-center text-muted fs-12">
                                                    <i className="bi bi-clock me-2"></i>
                                                    Last Check-in: <span className="ms-1 fw-semibold">{user.lastCheckIn}</span>
                                                </div>

                                                {/* View Details Button */}
                                                <div className="mt-3">
                                                    <button className="btn btn-primary-transparent btn-sm w-100">
                                                        <i className="bi bi-eye me-1"></i>
                                                        View Details
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {loading && (
                <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ background: 'rgba(0,0,0,0.5)', zIndex: 9999 }}>
                    <div className="text-center">
                        <div className="spinner-border text-light mb-3" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="text-white">Processing attendance data...</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeviceAttendanceSummaryScreen;