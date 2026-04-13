import Smloader from "../../common/smloader/smloader";
import { Button, Modal } from "react-bootstrap";
import React from "react";

const EmployeeDelModel = ({
    handleCloseModal,
    handleConfirm,
    showModal,
    delObject,
    loader,
}) => {
    return (
        <div>
            <Modal
                onHide={handleCloseModal}
                backdrop="static"
                show={showModal}
                keyboard={false}
                centered
            >
                <Modal.Header
                    closeButton
                    closeVariant="white"
                    className="border-0 bg-primary-gradient"
                >
                    <Modal.Title as="h5" className="d-flex align-items-center gap-2 mb-0 text-white">
                        <i className="ri-user-unfollow-line"></i>
                        Suspend Employee
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body
                    className="text-center py-3"
                    style={{ padding: '2rem' }}
                >
                    <div className="mb-3">
                        <div
                            className="bg-primary-gradient mx-auto d-flex align-items-center justify-content-center rounded-circle"
                            style={{
                                height: '60px',
                                width: '60px',
                            }}
                        >
                            <i
                                className="ri-user-unfollow-line text-white"
                                style={{ fontSize: '2rem' }}
                            ></i>
                        </div>
                    </div>

                    <h5 className="mb-3" style={{ color: '#2c3e50', fontWeight: '600' }}>
                        Are you sure you want to suspend this employee?
                    </h5>
                    <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>
                        This employee will be suspended and moved to the suspended employees list. They can be reactivated later if needed. The employee data will be preserved.
                    </p>

                    {delObject && (
                        <div
                            className="p-3 rounded mb-2 bg-light"
                            style={{
                                border: '1px solid #dee2e6'
                            }}
                        >
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="rounded-circle d-flex align-items-center justify-content-center"
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        background: 'linear-gradient(135deg, #3498db 0%, #5dade2 100%)',
                                        color: 'white'
                                    }}
                                >
                                    <i className="ri-user-line" style={{ fontSize: '1.2rem' }}></i>
                                </div>
                                <div className="text-start">
                                    <div className="fw-semibold text-primary">
                                        {delObject?.name || 'Employee Name'}
                                    </div>
                                    <small className="text-muted">
                                        {delObject.email || 'employee@example.com'}
                                    </small>
                                </div>
                            </div>
                        </div>
                    )}

                    <div
                        className="p-2 rounded"
                        style={{
                            background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
                            border: '1px solid rgba(52, 152, 219, 0.2)'
                        }}
                    >
                        <div className="d-flex align-items-cente gap-2 text-info">
                            <i className="ri-information-line"></i>
                            <small style={{ fontSize: '0.85rem', fontWeight: '500' }}>
                                <strong>Note:</strong> Suspended employees can be reactivated anytime from the "Suspended Employees" section.
                            </small>
                        </div>
                    </div>
                </Modal.Body>

                <Modal.Footer
                    className="border-0 pt-0"
                    style={{ padding: '0 2rem 2rem 2rem' }}
                >
                    <div className="d-flex gap-3 w-100">
                        <Button
                            variant=""
                            onClick={handleCloseModal}
                            disabled={loader}
                            className="flex-fill btn-danger-gradient"
                            style={{
                                transition: 'all 0.3s ease',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                border: 'none',
                                color: 'white',
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(108, 117, 125, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                            }}
                        >
                            <i className="ri-close-line me-2"></i>
                            Cancel
                        </Button>

                        <Button
                            variant=""
                            onClick={() => handleConfirm(delObject?.email, delObject?.isChecked, delObject?.index, delObject?.id)}
                            disabled={loader}
                            className="flex-fill btn-primary-gradient"
                            style={{
                                transition: 'all 0.3s ease',
                                padding: '0.75rem 1.5rem',
                                borderRadius: '8px',
                                fontWeight: '600',
                                border: 'none',
                                color: 'white',
                            }}
                            onMouseEnter={(e) => {
                                if (!loader) {
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 6px 20px rgba(243, 156, 18, 0.3)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = 'none';
                            }}
                        >
                            {loader ? (
                                <>
                                    <Smloader size={"spinner-border-sm text-white me-2"} />
                                    Suspending...
                                </>
                            ) : (
                                <>
                                    <i className="ri-user-unfollow-line me-2"></i>
                                    Yes, Suspend Employee
                                </>
                            )}
                        </Button>
                    </div>
                </Modal.Footer>
            </Modal>

        </div>
    );
};

export default EmployeeDelModel;