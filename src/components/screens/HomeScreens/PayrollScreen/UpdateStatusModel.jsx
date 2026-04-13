import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import Smloader from "../../../common/smloader/smloader";

const UpdateStatusModal = ({
  show,
  onClose,
  onConfirm,
  entityId,
  initialStatus = "pending",
  loader = false,
  title = "Update Status",
  statusOptions = [
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
    { label: "Pending", value: "pending" },
  ],
}) => {
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus, show]);

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title as="h6">{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form.Group>
          <Form.Label className="text-primary">
            Select Status
          </Form.Label>

          <Form.Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={loader}
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="secondary"
          onClick={onClose}
          disabled={loader}
        >
          Cancel
        </Button>

        <Button
          variant={
            status === "approved"
              ? "success"
              : status === "rejected"
              ? "danger"
              : "secondary"
          }
          onClick={() => onConfirm(entityId, status)}
          disabled={loader}
        >
          {loader ? <Smloader size="spinner-border-sm" /> : "Update"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateStatusModal;
