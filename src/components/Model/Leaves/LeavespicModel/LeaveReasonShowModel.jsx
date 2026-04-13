import { Modal, Button } from "react-bootstrap";

const LeaveReasonShowModel = ({ show, onHide, reason }) => {
  return (
    <Modal show={show} onHide={onHide} size="md" centered>
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">Leave Reason</Modal.Title>
      </Modal.Header>

      <Modal.Body
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          overflowX: "hidden",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}
      >
        <p className="text-muted mb-0">{reason}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LeaveReasonShowModel;
