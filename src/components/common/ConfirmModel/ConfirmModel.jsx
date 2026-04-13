import { Button, Modal } from "react-bootstrap";
import Smloader from "../smloader/smloader";
import React from "react";

const ConfirmModel = ({
  handleCloseModal,
  handleConfirm,
  showModal,
  delObject,
  loader,
}) => {
  return (
    <div>
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title as="h6" className="">
            Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-primary">
          Are you sure you want to delete?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="primary"
            onClick={handleCloseModal}
            disabled={loader}
          >
            No
          </Button>
          <Button variant="danger" onClick={() => handleConfirm(delObject?.email, delObject?.isChecked, delObject?.index, delObject?.id)} disabled={loader}>
            {loader ? <Smloader size={"spinner-border-sm"} /> : "Yes"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ConfirmModel;

