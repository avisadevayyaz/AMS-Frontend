import moment from 'moment'
import React from 'react'

const UserSummaryCard = ({ userInfo, monthlySummary = { presentDays: 0, avgHours: 0 } }) => {
    return (
        <div className="card custom-card">
            <div className="card-body">
                <div className="row g-4 align-items-stretch">
                    <div className="col-lg-3 col-md-4">
                        <div className="employee-profile">
                            <img
                                src={userInfo?.profileUrl || '/src/assets/images/faces/2.jpg'}
                                alt={userInfo?.name}
                                className="employee-photo"
                            />
                            <div className="employee-overlay">
                                <h5 className="mb-1">{userInfo?.name}</h5>
                                <p className="mb-0">{userInfo?.designation || userInfo?.position || 'Software Engineer'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-9 col-md-8">
                        <div className="row g-3">
                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Employee ID</p>
                                    <h6>{userInfo?.id || userInfo?.attendanceId}</h6>
                                </div>
                            </div>

                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Department</p>
                                    <h6>{userInfo?.department || userInfo?.departmentId?.name || 'Development'}</h6>
                                </div>
                            </div>

                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Joining Date</p>
                                    <h6>{moment.utc(userInfo?.joiningDate || userInfo?.hireDate).format("MMM DD, YYYY") || '15 Jan 2023'}</h6>
                                </div>
                            </div>

                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Email</p>
                                    <h6 className="text-truncate">{userInfo?.email}</h6>
                                </div>
                            </div>

                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Status</p>
                                    <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                                        {userInfo?.status}
                                    </span>
                                </div>
                            </div>

                            <div className="col-sm-6 col-xl-4">
                                <div className="info-card">
                                    <p className="label">Attendance Month</p>
                                    <h6>{moment.utc(userInfo?.month).format("MMM DD, YYYY") || 'October 2024'}</h6>
                                </div>
                            </div>

                            <div className="col-12">
                                <div className="info-card info-card--highlight">
                                    <div>
                                        <p className="label">Overview</p>
                                        <h6 className="mb-0">
                                            Present {monthlySummary?.presentDays || 0} days · Avg {monthlySummary?.avgHours || monthlySummary?.avgWorkingHours || '0'} hrs/day
                                        </h6>
                                    </div>
                                    {/* <button className="btn btn-sm btn-outline-primary rounded-pill">
                                        <i className="bi bi-download me-1"></i>Download Report
                                    </button> */}
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    )
}

export default UserSummaryCard