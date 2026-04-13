import { Form, Modal } from "react-bootstrap";

const FilterBanModal = ({ handleCloseModal, showModal, setBan, ban }) => {
  const handleBanChange = (event) => {
    setBan(event.target.value);
  };

  return (
    <div>
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title as="h6" className="">
            Select Filters
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-primary">
          <h6 className="mb-2">Status</h6>
          <div className="form-check mb-2">
            <Form.Check
              className="form-check-inline pointer-cursor"
              label={<span className="pointer-cursor">InActive</span>}
              type="radio"
              id="inactive"
              name="ban"
              value="inactive"
              checked={ban === "inactive"}
              onChange={handleBanChange}
              onClick={handleCloseModal}
            />
          </div>
          <div className="form-check mb-2">
            <Form.Check
              className="form-check-inline pointer-cursor"
              label={<span className="pointer-cursor">Active</span>}
              type="radio"
              id="active"
              name="ban"
              value="active"
              checked={ban === "active"}
              onChange={handleBanChange}
              onClick={handleCloseModal}
            />
          </div>
          <div className="form-check mb-2">
            <Form.Check
              className="form-check-inline pointer-cursor"
              label={<span className="pointer-cursor">All</span>}
              type="radio"
              id="all"
              name="ban"
              value="all"
              checked={ban === "all"}
              onChange={handleBanChange}
              onClick={handleCloseModal}
            />
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default FilterBanModal;
