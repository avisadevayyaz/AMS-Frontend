import { Button, Modal } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";
import React from "react";

const LeaveDeleteModel = ({
  handleCloseDeleteModal,
  handleConfirmDel,
  showDeleteModal,
  requestToDelete,
  delloder,
}) => {
  return (
    <div>
      <Modal
        show={showDeleteModal}
        onHide={handleCloseDeleteModal}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header
          closeButton
          closeVariant="white"
          className="border-0 bg-danger-gradient"
        >
          <Modal.Title
            as="h5"
            className="d-flex align-items-center gap-2 mb-0 text-white"
          >
            <i className="ri-delete-bin-5-line"></i>
            Delete Leave Request
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="py-3" style={{ padding: "2rem" }}>
          <div className="mb-3">
            <div
              className="bg-danger-gradient mx-auto d-flex align-items-center justify-content-center rounded-circle"
              style={{
                height: "60px",
                width: "60px",
              }}
            >
              <i
                className="ri-delete-bin-5-line text-white"
                style={{ fontSize: "2rem" }}
              ></i>
            </div>
          </div>

          <h5
            className="mb-3 text-center"
            style={{ color: "#2c3e50", fontWeight: "600" }}
          >
            Are you sure you want to delete this leave request?
          </h5>

          {requestToDelete && (
            <div
              className="p-3 rounded mb-3 bg-light"
              style={{
                border: "1px solid #dee2e6",
              }}
            >
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "50px",
                    height: "50px",
                    background:
                      "linear-gradient(135deg, #3498db 0%, #5dade2 100%)",
                    color: "white",
                  }}
                >
                  <i
                    className="ri-user-line"
                    style={{ fontSize: "1.2rem" }}
                  ></i>
                </div>
                <div className="text-start">
                  <div className="fw-semibold text-primary">
                    {requestToDelete?.name || "Employee Name"}
                  </div>
                  <small className="text-muted">
                    {requestToDelete?.attendanceId || "Employee ID"} -{" "}
                    {requestToDelete?.leaveType || "Leave Type"}
                  </small>
                </div>
              </div>
            </div>
          )}

          <div
            className="p-2 rounded"
            style={{
              background: "linear-gradient(135deg, #ffe5e5 0%, #fff0f0 100%)",
              border: "1px solid rgba(220, 53, 69, 0.2)",
            }}
          >
            <div className="d-flex align-items-center gap-2 text-danger">
              <i className="ri-alert-line"></i>
              <small style={{ fontSize: "0.85rem", fontWeight: "500" }}>
                <strong>Warning:</strong> This action cannot be undone. The
                leave request will be permanently deleted.
              </small>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer
          className="border-0 pt-0"
          style={{ padding: "0 2rem 2rem 2rem" }}
        >
          <div className="d-flex gap-3 w-100">
            <Button
              variant=""
              onClick={handleCloseDeleteModal}
              className="flex-fill btn-secondary-gradient"
              style={{
                transition: "all 0.3s ease",
                padding: "0.75rem 1.5rem",
                borderRadius: "8px",
                fontWeight: "600",
                border: "none",
                color: "white",
              }}
            >
              <i className="ri-close-line me-2"></i>
              Cancel
            </Button>

            <Button
              variant=""
              onClick={() => handleConfirmDel()}
              disabled={delloder}
              className="flex-fill btn-danger-gradient"
              style={{
                transition: "all 0.3s ease",
                padding: "0.75rem 1.5rem",
                borderRadius: "8px",
                fontWeight: "600",
                border: "none",
                color: "white",
              }}
            >
              <i className="ri-delete-bin-5-line me-2"></i>
              {delloder && (
                <Smloader size={"text-white spinner-border-sm me-2  "} />
              )}
              Delete Request
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default LeaveDeleteModel;
