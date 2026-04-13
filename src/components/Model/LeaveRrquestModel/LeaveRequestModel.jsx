import { Modal, Button, Form } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";
import { useState, useEffect } from "react";

const LeaveRequestModal = ({
  selectedRequest,
  handleSubmit,
  handleChange,
  handleBlur,
  values,
  onHide,
  loader,
  show,
  formik,
}) => {
  return (
    <Modal show={show} onHide={onHide} size="md" centered>
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Leave Review</Modal.Title>
      </Modal.Header>

      <Form onSubmit={formik.handleSubmit}>
        <Modal.Body>
          {selectedRequest && (
            <div className="d-flex flex-column gap-4">
              <div>
                <h6 className="text-muted mb-1">
                  {selectedRequest?.name} - {selectedRequest?.leaveType}
                </h6>
              </div>

              <div className="col-12">
                <p className="text-muted small mb-1">Status</p>
                <div
                  style={{ width: "100%", maxWidth: "100%" }}
                  className="text-truncate"
                >
                  <Form.Select
                    className="w-100"
                    style={{
                      maxWidth: "50%",
                      whiteSpace: " nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                    name="status"
                    value={values?.status}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option
                      value="Pending"
                      disabled={
                        selectedRequest?.status?.toLowerCase() === "pending"
                      }
                    >
                      Pending
                      {selectedRequest?.status?.toLowerCase() === "pending" &&
                        "(Current)"}
                    </option>
                    <option
                      value="Approved"
                      disabled={
                        selectedRequest?.status?.toLowerCase() === "approved"
                      }
                    >
                      Approved
                      {selectedRequest?.status?.toLowerCase() === "approved" &&
                        "(Current)"}
                    </option>
                    <option
                      value="Rejected"
                      disabled={
                        selectedRequest?.status?.toLowerCase() === "rejected"
                      }
                    >
                      Rejected
                      {selectedRequest?.status?.toLowerCase() === "rejected" &&
                        "(Current)"}
                    </option>
                  </Form.Select>
                </div>
              </div>

              <div className="col-12">
                <p className="text-muted small mb-1">Review Notes</p>
                <Form.Control
                  as="textarea"
                  name="reviewNotes"
                  rows={4}
                  placeholder="Enter review notes here..."
                  value={values?.reviewNotes || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
            </div>
          )}
        </Modal.Body>

        <Modal.Footer>
          <>
            <Button variant="danger" onClick={onHide}>
            Close
          </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={
                loader ||
                values?.status?.toLowerCase() ===
                  selectedRequest?.status?.toLowerCase()
              }
            >
              {loader ? (
                <Smloader size={"text-white spinner-border-sm"} />
              ) : (
                "Confirm"
              )}
            </Button>
        

        
          </>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default LeaveRequestModal;
