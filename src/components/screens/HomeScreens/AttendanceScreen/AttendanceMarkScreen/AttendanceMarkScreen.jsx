import Smloader from '../../../../common/smloader/smloader';
import Pageheader from '../../../../pageheader/pageheader'
import React, { useState } from 'react'
import moment from 'moment'
import { Alert, Button, Modal } from 'react-bootstrap';

const AttendanceMarkScreen = ({
    setShowRestrictionModal,
    markAttendanceAction,
    markAttendanceLoader,
    showRestrictionModal,
    todayLogs,
    admin,
}) => {
    const [isCheckedIn, setIsCheckedIn] = useState(false);

    const currentTime = moment().format('hh:mm A');
    const currentDate = moment().format('dddd, MMMM DD, YYYY');

    const renderLogRow = (label, value, badge) => (
        <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div>
                <strong>{label}</strong>
                {badge && <span className={`badge ms-2 bg-${badge.variant}`}>{badge.text}</span>}
            </div>
            <span className="text-muted">{value ?? '--'}</span>
        </div>
    );

    return (
        <>
            <Pageheader
                title="Attendance Mark"
                heading="Attendance"
                active="Attendance Mark"
            />

            {!admin?.remoteMarkattendance && (
                <div className="card bg-warning-transparent border-warning mb-4">
                    <div className="card-body">
                        <div className="d-flex align-items-start">
                            <i className="bi bi-shield-exclamation me-3 fs-4 text-warning"></i>
                            <div>
                                <h6 className="mb-1 fw-semibold">Attendance Marking Restricted</h6>
                                <p className="mb-0 small text-muted">
                                    Your administrator has restricted manual attendance marking.
                                    Please use the biometric device or contact HR for assistance.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="row justify-content-center">
                <div className="col-xl-12 col-lg-10">
                    <div className="card custom-card overflow-hidden">
                        <div className="card-body p-0">
                            <div className="p-3 bg-primary text-center position-relative" style={{
                                color: 'white'
                            }}>
                                <div className="">
                                    <i className="bi bi-clock-history" style={{ fontSize: '3rem' }}></i>
                                </div>
                                <h3 className="fw-semibold mb-2 text-white">{currentTime}</h3>
                                <p className="mb-0 opacity-75">{currentDate}</p>
                            </div>

                            <div className="p-4">

                                <div className="card bg-light border-0 mb-4">
                                    <div className="card-body p-3">
                                        <div className="row text-center g-3">
                                            <div className="col-md-4">
                                                <div className="d-flex align-items-center justify-content-center">
                                                    <i className="bi bi-sunrise me-2 text-info"></i>
                                                    <div className="text-start">
                                                        <small className="d-block text-muted">Office Start</small>
                                                        <strong>10:30 AM</strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="d-flex align-items-center justify-content-center">
                                                    <i className="bi bi-exclamation-triangle me-2 text-warning"></i>
                                                    <div className="text-start">
                                                        <small className="d-block text-muted">Late After</small>
                                                        <strong>10:45 AM</strong>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="d-flex align-items-center justify-content-center">
                                                    <i className="bi bi-hourglass me-2 text-primary"></i>
                                                    <div className="text-start">
                                                        <small className="d-block text-muted">Min Hours</small>
                                                        <strong>4 Hours</strong>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <button
                                        className="btn btn-lg btn-wave waves-effect waves-light px-5"
                                        style={{
                                            color: !admin?.remoteMarkattendance ? 'black' : 'white',
                                            border: 'none',
                                            borderRadius: '50px',
                                            fontSize: '1.1rem',
                                            fontWeight: '600',
                                            width: "180px",
                                            backgroundColor: !admin?.remoteMarkattendance ? '#e2e2e2' : '#72068b',
                                        }}
                                        onClick={async () => {
                                            await markAttendanceAction();
                                            setIsCheckedIn(true);
                                        }}
                                        disabled={!admin?.remoteMarkattendance || markAttendanceLoader}
                                    >
                                        <i className="bi bi-hand-thumbs-up me-2"></i>
                                        {markAttendanceLoader ? <Smloader size="spinner-border-sm" /> : "Punch"}
                                    </button>

                                </div>

                                {
                                    todayLogs ? (
                                        <div className="card custom-card border-0 shadow-sm mt-4">
                                            <div
                                                className="card-header border-0 rounded-top"
                                                style={{
                                                    background: 'linear-gradient(135deg, var(--primary-bg, #7e569c), #7e569c)',
                                                    color: '#fff'
                                                }}
                                            >
                                                <div className="d-flex flex-wrap justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="mb-1 text-white">{todayLogs?.attendance?.user?.name ?? '—'}</h6>
                                                        <small className="opacity-75">{todayLogs?.attendance?.user?.role ?? '—'}</small>
                                                    </div>
                                                </div>


                                                <div className="mx-3 d-flex flex-wrap gap-4 mt-3">

                                                    <span className=" badge bg-white text-primary fw-semibold">
                                                        {todayLogs?.attendance?.day ?? 'Today'}
                                                    </span>
                                                    <span className={`badge bg-${todayLogs?.attendance?.status === 'Present' ? 'success' : 'warning'} text-white`}>
                                                        Status · {todayLogs?.attendance?.status ?? 'Pending'}
                                                    </span>
                                                    <span className="badge bg-primary text-white">Punches · {todayLogs?.totalPunches ?? 0}</span>
                                                    {todayLogs.attendance?.totalHours && (
                                                        <span className="badge bg-primary text-white">
                                                            Total Hours · {todayLogs.attendance.totalHours}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="card-body bg-light">
                                                <div className="row g-3">
                                                    {renderLogRow('Check-In', todayLogs?.attendance?.checkIn, { text: 'Start', variant: 'primary' })}
                                                    {renderLogRow('Break Out', todayLogs?.attendance?.breakOut, { text: 'Break', variant: 'warning' })}
                                                    {renderLogRow('Break In', todayLogs?.attendance?.breakIn, { text: 'Resume', variant: 'info' })}
                                                    {renderLogRow('Check-Out', todayLogs?.attendance?.checkOut, { text: 'End', variant: 'success' })}
                                                </div>

                                                {todayLogs?.attendance?.tempBreaks?.length > 0 && (
                                                    <div className="mt-4">
                                                        <div className="d-flex align-items-center mb-2">
                                                            <span className="badge bg-primary-transparent text-primary me-2">
                                                                {todayLogs.attendance.tempBreaks.length} Temp Breaks
                                                            </span>
                                                            <hr className="flex-grow-1 mb-0" />
                                                        </div>
                                                        <div className="list-group list-group-flush rounded">
                                                            {todayLogs.attendance.tempBreaks.map((slot, idx) => (
                                                                <div key={slot._id ?? idx} className="list-group-item d-flex justify-content-between">
                                                                    <span className="fw-semibold text-secondary">Break {idx + 1}</span>
                                                                    <span className="text-muted">
                                                                        {slot.breakIn ?? '--'} → {slot.breakOut ?? '--'}
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="alert alert-info border mt-4 mb-0">
                                            No punches recorded yet. Hit “Punch” to create your first entry.
                                        </div>
                                    )}

                                <div className="text-center mt-4">
                                    <p className="text-muted fs-12 mb-0">
                                        <i className="bi bi-info-circle me-1"></i>
                                        {!isCheckedIn
                                            ? "Click the button above to mark your check-in for today"
                                            : "Don't forget to check out when you leave"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="row g-3 mt-2">
                        <div className="col-md-6">
                            <div className="card custom-card border">
                                <div className="card-body">
                                    <div className="d-flex align-items-center">
                                        <div className="me-3">
                                            <span className="avatar avatar-md bg-primary-transparent">
                                                <i className="bi bi-calendar-check fs-5"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="mb-1 text-muted">This Month</p>
                                            <h5 className="mb-0">22 Days Present</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card custom-card border">
                                <div className="card-body">
                                    <div className="d-flex align-items-center">
                                        <div className="me-3">
                                            <span className="avatar avatar-md bg-success-transparent">
                                                <i className="bi bi-clock-history fs-5"></i>
                                            </span>
                                        </div>
                                        <div className="flex-fill">
                                            <p className="mb-1 text-muted">Avg Work Hours</p>
                                            <h5 className="mb-0">8.5 Hours</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> */}



                </div>
            </div >

            <Modal centered show={showRestrictionModal} onHide={() => setShowRestrictionModal(false)}>
                <Modal.Header closeButton className="bg-warning text-white">
                    <Modal.Title>
                        <i className="bi bi-shield-exclamation me-2"></i>
                        Manual Attendance Disabled
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="text-center py-3">
                        <i className="bi bi-lock-fill text-warning" style={{ fontSize: '3rem' }}></i>
                        <h5 className="mt-3 mb-2">Attendance Marking Restricted</h5>
                        <p className="text-muted">
                            Your administrator has disabled manual attendance marking.
                            Please use the biometric attendance device or contact your HR department for assistance.
                        </p>
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowRestrictionModal(false)}>
                        Understood
                    </Button>
                    <Button variant="primary" onClick={() => {
                        setShowRestrictionModal(false);
                        // Optionally navigate to contact page or open email
                    }}>
                        Contact HR
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default AttendanceMarkScreen