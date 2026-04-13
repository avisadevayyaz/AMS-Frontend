import { Button, Modal, Form } from "react-bootstrap";
import Smloader from "../smloader/smloader";
import React from "react";

const Confirm = ({
  handleCloseModal,
  handleConfirm,
  loader = false,
  showModal,
  selectedActionType,
  setSelectedActionType,
  title,
  description = "Are you sure you want to proceed?",
  showReasonOptions = false,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  disabled = false,
}) => {
  const onSubmit = () => {
    handleConfirm();
  };

  return (
    <Modal centered show={showModal} onHide={handleCloseModal}>
      <Modal.Header closeButton>
        <Modal.Title as="h6">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {showReasonOptions ? (
          <>
            <p>Select Reason:</p>
            <Form.Check
              type="radio"
              label="Ban"
              name="reason"
              value="ban"
              checked={selectedActionType === "ban"}
              onChange={(e) => setSelectedActionType(e.target.value)}
            />
            <Form.Check
              type="radio"
              label="Point Deduction"
              name="reason"
              value="point_deduction"
              checked={selectedActionType === "point_deduction"}
              onChange={(e) => setSelectedActionType(e.target.value)}
            />
          </>
        ) : (
          <p>{description}</p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleCloseModal} disabled={loader}>
          {cancelLabel}
        </Button>
        <Button
          variant="primary"
          onClick={onSubmit}
          disabled={loader || disabled || (showReasonOptions && !selectedActionType)}
        >
          {loader ? <Smloader size="spinner-border-sm" /> : submitLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Confirm;
