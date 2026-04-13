import React from "react";
import { Card, Form, Row, Col, Button, InputGroup } from "react-bootstrap";
import Pageheader from "../../../../pageheader/pageheader";
import Smloader from "../../../../common/smloader/smloader";

const CreateSalaryScreen = ({
  loader,
  Values,
  errors,
  touched,
  searchTerm,
  selectedUser,
  showDropdown,
  updateLoader,
  handelSubmit,
  handleChange,
  editingSalary,
  filteredUsers,
  setSearchTerm,
  setShowDropdown,
  handleClearUser,
  handleUserSelect,
}) => {
  const hasValues =
    Number(Values.basicSalary) > 0 ||
    Number(Values.allowances?.internet) > 0 ||
    Number(Values.allowances?.transport) > 0 ||
    Number(Values.allowances?.other) > 0;

  return (
    <div>
      <Pageheader
        title={editingSalary ? " Update Salary " : " Add Salary "}
        heading={editingSalary ? "Update" : "Add"}
        active={editingSalary ? "  Update Salary" : "  Add Salary"}
      />
      <div className=" bg-light">
        <div className="container">
          <Card className="shadow-sm border-0">
            <div className="bg-primary text-white p-4">
              <h4 className="m-0 fw-bold text-start text-white ">
                {editingSalary
                  ? "Update Salary For Employee"
                  : "Add New Salary For Employee"}
              </h4>
            </div>

            <Card.Body className="px-4 py-4">
              <Form onSubmit={handelSubmit}>
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Label className="fw-bold">Employee </Form.Label>
                    {Values?.selectedUser ? (
                      <div
                        className="d-flex align-items-center justify-content-between p-2 rounded shadow-sm mb-2"
                        style={{
                          background:
                            "linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)",
                          border: "1px solid rgba(52, 152, 219, 0.3)",
                        }}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <div
                            className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                              width: "40px",
                              height: "40px",
                              background:
                                "linear-gradient(135deg, #3498db 0%, #5dade2 100%)",
                              color: "white",
                              fontWeight: "600",
                            }}
                          >
                            {Values.selectedUser.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="fw-semibold text-dark">
                              {Values.selectedUser.name}
                            </div>
                            <small className="text-muted">
                              {Values.selectedUser.email}
                            </small>
                          </div>
                        </div>
                        <Button
                          variant=""
                          size="sm"
                          onClick={handleClearUser}
                          className="btn-close-white bg-danger rounded-circle"
                          style={{ width: "28px", height: "28px" }}
                        >
                          <i className="ri-close-line text-white"></i>
                        </Button>
                      </div>
                    ) : (
                      <>
                        <InputGroup>
                          <InputGroup.Text
                            className="bg-light border-end-0"
                            style={{ borderRadius: "8px 0 0 8px" }}
                          >
                            <i className="ri-search-line text-secondary"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => setShowDropdown(true)}
                            placeholder="Search employee by name or email..."
                            className="border-0 shadow-sm"
                            style={{ borderRadius: "0 8px 8px 0" }}
                          />
                        </InputGroup>
                        {showDropdown && searchTerm && (
                          <div
                            className="border rounded shadow-lg mt-2"
                            style={{
                              maxHeight: "250px",
                              overflowY: "auto",
                              position: "relative",
                              zIndex: 1000,
                              background: "white",
                              borderRadius: "8px",
                            }}
                          >
                            {filteredUsers?.length > 0 ? (
                              filteredUsers.map((user) => (
                                <div
                                  key={user._id}
                                  className="p-3 border-bottom"
                                  style={{
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                  }}
                                  onClick={() => handleUserSelect(user)}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.background =
                                      "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)";
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "white";
                                  }}
                                >
                                  <div className="d-flex align-items-center gap-3">
                                    <div
                                      className="bg-secondary-gradient rounded-circle d-flex align-items-center justify-content-center"
                                      style={{
                                        width: "35px",
                                        height: "35px",
                                        color: "white",
                                        fontSize: "0.8rem",
                                        fontWeight: "600",
                                      }}
                                    >
                                      {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                      <div className="fw-semibold text-dark">
                                        {user.name}
                                      </div>
                                      <small className="text-muted">
                                        {user.email}
                                      </small>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="p-4 text-center">
                                <i
                                  className="ri-user-search-line text-muted"
                                  style={{ fontSize: "2rem" }}
                                ></i>
                                <p className="text-muted mb-0 mt-2">
                                  No employees found
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                    {touched.selectedUser && errors.selectedUser && (
                      <div className="text-danger mt-1 small">
                        {errors.selectedUser}
                      </div>
                    )}
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="fw-bold">Basic Salary</Form.Label>
                      <Form.Control
                        type="text"
                        name="basicSalary"
                        value={Values.basicSalary}
                        onChange={(e) => {
                          if (e.target.value < 0) {
                            e.target.value = 0;
                          }
                          handleChange(e);
                        }}
                        onKeyDown={(e) => {
                          const allowedKeys = [
                            "Backspace",
                            "Tab",
                            "ArrowLeft",
                            "ArrowRight",
                            "Delete",
                            "Enter",
                          ];
                          if (
                            !allowedKeys.includes(e.key) &&
                            !/^\d$/.test(e.key)
                          ) {
                            e.preventDefault();
                          }
                        }}
                        isInvalid={touched.basicSalary && !!errors.basicSalary}
                        placeholder="Enter basic salary"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.basicSalary}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="mb-3"></Row>

                <div className="p-3 bg-light border rounded mb-3">
                  <h6 className="fw-bold mb-3">Allowances</h6>

                  <Row>
                    <Col md={4} className="mb-3">
                      <Form.Group>
                        <Form.Label className="fw-bold">Internet</Form.Label>
                        <Form.Control
                          type="text"
                          name="allowances.internet"
                          placeholder="Enter basic salary"
                          value={Values.allowances.internet}
                          onChange={(e) => {
                            if (e.target.value < 0) {
                              e.target.value = 0;
                            }
                            handleChange(e);
                          }}
                          onKeyDown={(e) => {
                            const allowedKeys = [
                              "Backspace",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                              "Delete",
                              "Enter",
                            ];
                            if (
                              !allowedKeys.includes(e.key) &&
                              !/^\d$/.test(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }}
                          isInvalid={
                            touched.allowances?.internet &&
                            !!errors.allowances?.internet
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.allowances?.internet}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Form.Group>
                        <Form.Label className="fw-bold">Transport</Form.Label>
                        <Form.Control
                          type="text"
                          name="allowances.transport"
                          placeholder="Enter basic salary"
                          value={Values.allowances.transport}
                          onChange={(e) => {
                            if (e.target.value < 0) {
                              e.target.value = 0;
                            }
                            handleChange(e);
                          }}
                          onKeyDown={(e) => {
                            const allowedKeys = [
                              "Backspace",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                              "Delete",
                              "Enter",
                            ];
                            if (
                              !allowedKeys.includes(e.key) &&
                              !/^\d$/.test(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }}
                          isInvalid={
                            touched.allowances?.transport &&
                            !!errors.allowances?.transport
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.allowances?.transport}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col md={4} className="mb-3">
                      <Form.Group>
                        <Form.Label className="fw-bold">Other</Form.Label>
                        <Form.Control
                          type="text"
                          name="allowances.other"
                          placeholder="Enter other allowance"
                          value={Values.allowances.other}
                          onChange={(e) => {
                            if (e.target.value < 0) {
                              e.target.value = 0;
                            }
                            handleChange(e);
                          }}
                          onKeyDown={(e) => {
                            const allowedKeys = [
                              "Backspace",
                              "Tab",
                              "ArrowLeft",
                              "ArrowRight",
                              "Delete",
                              "Enter",
                            ];
                            if (
                              !allowedKeys.includes(e.key) &&
                              !/^\d$/.test(e.key)
                            ) {
                              e.preventDefault();
                            }
                          }}
                          isInvalid={
                            touched.allowances?.other &&
                            !!errors.allowances?.other
                          }
                        />
                        <Form.Control.Feedback type="invalid">
                          {errors.allowances?.other}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  </Row>
                </div>

                {hasValues && (
                  <div className="border border-success bg-success bg-opacity-10 p-3 rounded mb-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <p className="m-0 fw-bold text-success">Total Amount</p>
                      <h4 className="m-0 fw-bold text-success">
                        Rs.{" "}
                        {Number(Values.basicSalary || 0) +
                          Number(Values.allowances?.internet || 0) +
                          Number(Values.allowances?.transport || 0) +
                          Number(Values.allowances?.other || 0)}
                      </h4>
                    </div>
                  </div>
                )}

                <Row>
                  <Col md={6}>
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-25 fw-bold"
                      disabled={loader || updateLoader}
                    >
                      {editingSalary
                        ? updateLoader && (
                          <Smloader
                            size={"text-white spinner-border-sm me-2"}
                          />
                        )
                        : loader && (
                          <Smloader
                            size={"text-white spinner-border-sm me-2"}
                          />
                        )}

                      {editingSalary ? "Update" : "Save"}
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateSalaryScreen;
