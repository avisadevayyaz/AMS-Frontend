import React from "react";
import { Modal, Button } from "react-bootstrap";

const DeleteDepartmentModal = ({
  showModal,
  handleCloseModal,
  handleConfirm,
  departmentData,
  loader,
}) => {
  return (
    <Modal
      show={showModal}
      onHide={handleCloseModal}
      centered
      backdrop="static"
    >
      <Modal.Header
        closeButton
        closeVariant="white"
        className="border-0 bg-danger-gradient"
      >
        <Modal.Title
          as="h5"
          className="text-white d-flex align-items-center gap-2 mb-0"
        >
          <i className="ri-delete-bin-line"></i>
          {departmentData ? "Detete Holidys" : " Delete Department"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-center py-4" style={{ padding: "2rem" }}>
        <div className="mb-3">
          <div
            className="bg-danger-gradient mx-auto d-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: "80px",
              height: "80px",
              boxShadow: "0 8px 32px rgba(243, 156, 18, 0.3)",
            }}
          >
            <i
              className="ri-alert-line text-white"
              style={{ fontSize: "2rem" }}
            ></i>
          </div>
        </div>

        {/* Warning Message */}
        <h5 className="mb-3" style={{ color: "#2c3e50", fontWeight: "600" }}>
          Are you sure you want to delete this{" "}
          {departmentData ? "Holiday" : "department"}?
        </h5>

        <p
          className="text-muted mb-4"
          style={{ fontSize: "0.95rem", lineHeight: "1.5" }}
        >
          {departmentData
            ? ""
            : "This action cannot be undone. All data associated with this department will be permanently removed."}
        </p>

        <div
          className="p-3 rounded"
          style={{
            background:
              "linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%)",
            border: "1px solid rgba(231, 76, 60, 0.2)",
          }}
        >
          <small className="text-danger fw-semibold">
            <i className="ri-error-warning-line me-2"></i>
            Warning: This will affect all employees in this{" "}
            {departmentData ? "" : "department"}
          </small>
        </div>
      </Modal.Body>

      <Modal.Footer
        className="border-0 pt-0"
        style={{ padding: "0 2rem 2rem 2rem" }}
      >
        <div className="d-flex gap-3 w-100">
          <Button
            variant=""
            onClick={handleCloseModal}
            disabled={loader}
            className="flex-fill btn-danger-gradient"
            style={{
              border: "none",
              borderRadius: "8px",
              padding: "0.75rem 1.5rem",
              fontWeight: "600",
              color: "white",
              transition: "all 0.3s ease",
            }}
          >
            <i className="ri-close-line me-2"></i>
            Cancel
          </Button>

          <Button
            variant=""
            onClick={() => handleConfirm()}
            disabled={loader}
            className="flex-fill"
            style={{
              background: "linear-gradient(135deg, #e74c3c 0%, #ec7063 100%)",
              border: "none",
              borderRadius: "8px",
              padding: "0.75rem 1.5rem",
              fontWeight: "600",
              color: "white",
              transition: "all 0.3s ease",
            }}
          >
            {loader ? (
              <>
                <span className="spinner-border spinner-border-sm text-white me-2"></span>
                Deleting...
              </>
            ) : (
              <>
                <i className="ri-delete-bin-line me-2"></i>
                Yes, Delete {departmentData ? "Holidays" : "Department"}
              </>
            )}
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default DeleteDepartmentModal;
