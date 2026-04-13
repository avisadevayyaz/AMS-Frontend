import { Form, Modal } from "react-bootstrap";

const FilterLeaveStatusModal = ({
  handleCloseModal,
  showModal,
  setFilter,
  filter,
  filterType = "both",
}) => {
  const handleStatusChange = (event) => {
    setFilter({
      ...filter,
      status: event.target.value,
    });
    handleCloseModal();
  };

  const handleLeaveTypeChange = (event) => {
    setFilter({
      ...filter,
      leaveType: event.target.value,
    });
    handleCloseModal();
  };

  const getModalTitle = () => {
    if (filterType === "status") return "Filter by Status";
    if (filterType === "leaveType") return "Filter by Leave Type";
    return "Select Filters";
  };

  return (
    <Modal show={showModal} onHide={handleCloseModal}>
      <Modal.Header closeButton>
        <Modal.Title as="h6">{getModalTitle()}</Modal.Title>
      </Modal.Header>

      <Modal.Body className="text-primary">
        {(filterType === "status" || filterType === "both") && (
          <>
            <h6 className="mb-2">Leave Status</h6>

            <div className="form-check mb-2">
              <Form.Check
                label="All"
                type="radio"
                name="status"
                value="all"
                checked={filter?.status === "all"}
                onChange={handleStatusChange}
              />
            </div>

            <div className="form-check mb-2">
              <Form.Check
                label="Pending"
                type="radio"
                name="status"
                value="pending"
                checked={filter?.status === "pending"}
                onChange={handleStatusChange}
              />
            </div>

            <div className="form-check mb-2">
              <Form.Check
                label="Approved"
                type="radio"
                name="status"
                value="approved"
                checked={filter?.status === "approved"}
                onChange={handleStatusChange}
              />
            </div>

            <div className="form-check mb-2">
              <Form.Check
                label="Rejected"
                type="radio"
                name="status"
                value="rejected"
                checked={filter?.status === "rejected"}
                onChange={handleStatusChange}
              />
            </div>

            {filterType === "both" && <hr />}
          </>
        )}

        {(filterType === "leaveType" || filterType === "both") && (
          <>
            <h6 className="mb-2">Leave Type</h6>

            <Form.Select
              className="mb-3"
              value={filter?.leaveType}
              onChange={handleLeaveTypeChange}
            >
              <option value="all">All</option>
              <option value="sick">Sick</option>
              <option value="casual">Casual</option>
              <option value="annual">Annual</option>
              <option value="maternity">Maternity</option>
              <option value="paternity">Paternity</option>
              <option value="bereavement">Bereavement</option>
              <option value="other">Other</option>
            </Form.Select>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default FilterLeaveStatusModal;
