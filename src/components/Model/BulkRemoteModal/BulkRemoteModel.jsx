import React from "react";
import { Modal, Button } from "react-bootstrap";
import Smloader from "../../common/smloader/smloader";

const BulkRemoteModel = ({
  show,
  handleClose,
  onConfirm,
  noLoading,
  yesLoading,
  remoteMarkValue,
}) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Bulk Remote Attendance</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p style={{ fontSize: "15px", lineHeight: "1.6" }}>
          Do you want to <strong>enable Bulk Remote Attendance</strong> for the
          selected employees? Once activated, employees will be able to mark
          their attendance remotely in accordance with the company's attendance
          policies. Please confirm to proceed with this action.
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="primary"
          onClick={() => onConfirm(false)}
          disabled={noLoading || remoteMarkValue === false}
        >
          {noLoading && <Smloader size={"text-white spinner-border-sm me-2"} />}
          Disable Remote
        </Button>
        <Button
          variant="primary"
          onClick={() => onConfirm(true)}
          disabled={yesLoading || remoteMarkValue === true}
        >
          {yesLoading && (
            <Smloader size={"text-white spinner-border-sm me-2"} />
          )}
          Enable Remote
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default BulkRemoteModel;
