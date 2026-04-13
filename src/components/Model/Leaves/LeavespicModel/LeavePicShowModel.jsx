import { Modal } from "react-bootstrap";

const LeavePicShowModel = ({ show, onHide, image }) => {
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Document Preview</Modal.Title>
      </Modal.Header>

      <Modal.Body className="d-flex justify-content-center align-items-center">
        <div
          style={{
            width: "400px",
            height: "500px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "10px",
            overflow: "hidden",
            background: "#f8f9fa",
          }}
        >
          <img
            src={image}
            alt="Preview"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default LeavePicShowModel;
