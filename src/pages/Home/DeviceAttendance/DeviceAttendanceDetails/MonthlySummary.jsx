import React from 'react'

const MonthlySummary = ({ monthlySummary }) => {
    return (

        <div className="row">
            <div className="col-xl-3 col-lg-6 col-md-6">
                <div className="card custom-card">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="me-3">
                                <span className="avatar avatar-md bg-primary-transparent">
                                    <i className="bi bi-calendar3 fs-4"></i>
                                </span>
                            </div>
                            <div>
                                <p className="mb-1 text-muted">Total Days</p>
                                <h4 className="mb-0">{monthlySummary?.totalDays || 0}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
                <div className="card custom-card">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="me-3">
                                <span className="avatar avatar-md bg-success-transparent">
                                    <i className="bi bi-check-circle fs-4"></i>
                                </span>
                            </div>
                            <div>
                                <p className="mb-1 text-muted">Present Days</p>
                                <h4 className="mb-0">{monthlySummary?.presentDays || 0}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
                <div className="card custom-card">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="me-3">
                                <span className="avatar avatar-md bg-warning-transparent">
                                    <i className="bi bi-calendar-x fs-4"></i>
                                </span>
                            </div>
                            <div>
                                <p className="mb-1 text-muted">Leave / Absent / Weekend</p>
                                <h4 className="mb-0">
                                    {monthlySummary?.statusSummary ? (`${(monthlySummary?.statusSummary?.Leave || 0)} / ${(monthlySummary?.statusSummary?.Absent || 0)} /  ${(monthlySummary?.statusSummary?.Weekend || 0)}`) : (monthlySummary?.totalDays - monthlySummary?.presentDays || 0)}
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
                <div className="card custom-card">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="me-3">
                                <span className="avatar avatar-md bg-info-transparent">
                                    <i className="bi bi-clock-history fs-4"></i>
                                </span>
                            </div>
                            <div>
                                <p className="mb-1 text-muted">Avg Hours/Day</p>
                                <h4 className="mb-0">{monthlySummary?.avgHours || monthlySummary?.avgWorkingHours || 0}h</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default MonthlySummary