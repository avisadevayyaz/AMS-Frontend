import { Card, Form, Button, Row, Col, InputGroup } from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";
import React from "react";

const LeavesRequestScreen = ({
  values,
  errors,
  fileRef,
  touched,
  handleBlur,
  searchTerm,
  Createloader,
  handleSubmit,
  handleChange,
  showDropdown,
  setSearchTerm,
  filteredUsers,
  setShowDropdown,
  handleClearUser,
  attachmentPreview,
  handleUserSelect,
  handleAttachmentClick,
  handleAttachmentChange,
}) => {
  let userData = JSON.parse(localStorage.getItem("admin"));
  if (!userData) {
    userData = JSON.parse(sessionStorage.getItem("admin"));
  }
  const userRole = userData?.role;
  const isAdmin = userRole === "admin";

  return (
    <div style={{ width: "100%", maxWidth: "100%" }}>
      <Pageheader
        title=" Employee Leave Request"
        heading="Request"
        active=" Leave Request"
      />

      <p style={{ color: "#475569" }}>
        Submit your leave request for manager approval
      </p>

      <Card
        style={{
          width: "100%",
          background: "#fff",
          boxShadow: "0 4px 25px rgba(0,0,0,0.08)",
        }}
      >
        <Card.Body style={{ padding: "32px" }}>
          <Form onSubmit={handleSubmit}>
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#0f172a",
                paddingBottom: "16px",
                borderBottom: "1px solid #e2e8f0",
                marginBottom: "24px",
              }}
            >
              Leave Details
            </h2>
            {isAdmin && (
              <Row className="mb-3">
                <Col md={12}>
                  <Form.Label className="fw-bold">Employee </Form.Label>
                  {values?.selectedUser ? (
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
                          {values.selectedUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="fw-semibold text-dark">
                            {values.selectedUser.name}
                          </div>
                          <small className="text-muted">
                            {values.selectedUser.email}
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
              </Row>
            )}

            {/* <Row>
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
            </Row> */}

            <Row className="mb-4">
              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>
                  Start Date <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="date"
                  name="startDate"
                  value={values.startDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  min={new Date().toISOString().split("T")[0]}
                />
                {touched.startDate && errors.startDate && (
                  <div style={{ color: "red" }}>{errors.startDate}</div>
                )}
              </Col>

              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>
                  End Date <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Control
                  type="date"
                  name="endDate"
                  value={values.endDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  min={
                    values.startDate || new Date().toISOString().split("T")[0]
                  }
                />
                {touched.endDate && errors.endDate && (
                  <div style={{ color: "red" }}>{errors.endDate}</div>
                )}
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>
                  Leave Type <span style={{ color: "red" }}>*</span>
                </Form.Label>
                <Form.Select
                  name="leaveType"
                  value={values.leaveType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value="sick">Sick</option>
                  <option value="casual">Casual</option>
                  <option value="annual">Annual</option>
                  <option value="maternity">Maternity</option>
                  <option value="paternity">Paternity</option>
                  <option value="bereavement">Bereavement</option>
                  <option value="other">Other</option>
                </Form.Select>
                {touched.leaveType && errors.leaveType && (
                  <div style={{ color: "red" }}>{errors.leaveType}</div>
                )}
              </Col>
              {/* 
              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>
                  Number of Days
                </Form.Label>
                <Form.Control
                  type="number"
                  name="numberOfDays"
                  value={values.numberOfDays}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Col>
              {touched.numberOfDays && errors.numberOfDays && (
                <div style={{ color: "red" }}>{errors.numberOfDays}</div>
              )} */}
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>Half Day</Form.Label>
                <Form.Check
                  type="checkbox"
                  name="isHalfDay"
                  label="Apply as half day"
                  checked={values.isHalfDay}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Col>

              <Col md={6}>
                <Form.Label style={{ fontWeight: 500 }}>
                  Half Day Type
                </Form.Label>
                <Form.Select
                  name="halfDayType"
                  value={values.halfDayType}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={!values.isHalfDay}
                >
                  <option value="">Select</option>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                </Form.Select>
              </Col>
            </Row>

            <div className="mb-4">
              <Form.Label style={{ fontWeight: 500 }}>
                Reason for Leave <span style={{ color: "red" }}>*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="reason"
                value={values.reason}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.reason && errors.reason && (
                <div style={{ color: "red" }}>{errors.reason}</div>
              )}
            </div>

            {values.leaveType === "sick" && (
              <div className="mb-4">
                <Form.Label style={{ fontWeight: 500 }}>Attachment</Form.Label>

                <div
                  className="border rounded p-3 text-center"
                  style={{ cursor: "pointer" }}
                  onClick={handleAttachmentClick}
                >
                  {attachmentPreview ? (
                    <img
                      src={attachmentPreview}
                      alt="preview"
                      style={{
                        width: 120,
                        height: 120,
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span>Click to upload file</span>
                  )}
                </div>

                <input
                  type="file"
                  ref={fileRef}
                  style={{ display: "none" }}
                  accept="image/*,.pdf,.doc,.docx"
                  onChange={handleAttachmentChange}
                  name="attachment"
                />
                {values.attachment && (
                  <small className="text-muted mt-2 d-block">
                    Selected: {values?.attachment?.name}
                  </small>
                )}
              </div>
            )}

            <div
              style={{
                width: "200px",
                display: "flex",
                gap: "16px",
                paddingTop: "24px",
                borderTop: "1px solid #e2e8f0",
              }}
            >
              <Button
                style={{
                  width: "20px",
                  flex: 1,
                  background: "#2563eb",
                  border: "none",
                  padding: "10px",
                  fontWeight: "600",
                }}
                type="submit"
                disabled={Createloader}
              >
                {Createloader && (
                  <Smloader size={"text-white spinner-border-sm me-2 "} />
                )}
                Submit Request
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <div
        className="mb-4 p-2"
        style={{
          background: "#f8fafc",
          borderRadius: "8px",
          border: "1px solid #e2e8f0",
        }}
      >
        <p style={{ fontSize: "14px", color: "#475569" }}>
          <span style={{ fontWeight: 600, color: "#0f172a" }}>Note:</span> Your
          leave request will be reviewed within 2-3 Working days.
        </p>
      </div>
    </div>
  );
};

export default LeavesRequestScreen;
