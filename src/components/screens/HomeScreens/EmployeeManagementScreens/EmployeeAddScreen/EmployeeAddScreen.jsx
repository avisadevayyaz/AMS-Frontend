import {
  Card,
  Row,
  Col,
  Form,
  Button,
  ProgressBar,
  InputGroup,
} from "react-bootstrap";
import emptyUserImage from "../../../../../assets/images/brand-logos/user.png";
import { employeeSteps } from "../../../../../utils/utils";
import moment from "moment";
import React from "react";

const EmployeeAddScreen = ({
  departmentOptions,
  handleImageChange,
  handlePrevious,
  handleChange,
  handleSubmit,
  imagePreview,
  currentStep,
  handleNext,
  touched,
  loading,
  errors,
  values,
  setFieldValue,
}) => {
  const progress = (currentStep / 4) * 100;

  return (
    <>
      <Row className="mt-4">
        <Col>
          <Card className="border-0 shadow-sm">
            <Card.Body
              className="bg-primary-gradient text-white"
              style={{ borderRadius: "12px", padding: "1rem 1.5rem" }}
            >
              <Col md={12}>
                <div className="">
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "60px",
                        height: "60px",
                        background: "rgba(255,255,255,0.2)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <i
                        className="ri-user-add-line text-white"
                        style={{ fontSize: "1.8rem" }}
                      ></i>
                    </div>
                    <div>
                      <h3 className="mb-1 text-white fw-bold">
                        Add New Employee
                      </h3>
                      <p className="mb-0 text-white-50">
                        Fill in the employee information below
                      </p>
                    </div>
                  </div>
                </div>
              </Col>

              <div className="mt-2">
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-white fw-semibold">
                    Step {currentStep} of 4
                  </small>
                  <small className="text-white fw-semibold">
                    {Math.round(progress)}% Complete
                  </small>
                </div>
                <ProgressBar
                  className="bg-white bg-opacity-25 border border-light"
                  style={{ height: "10px", borderRadius: "10px" }}
                  striped
                  variant="primary"
                  now={progress}
                />
              </div>

              <Row className="mt-2 g-2">
                {employeeSteps.map((step) => (
                  <Col key={step.num} xs={6} md={3}>
                    <div
                      className="text-center p-1 rounded"
                      style={{
                        background:
                          currentStep >= step.num
                            ? "rgba(255,255,255,0.2)"
                            : "rgba(255,255,255,0.1)",
                        border:
                          currentStep === step.num
                            ? "2px solid white"
                            : "1px solid rgba(255,255,255,0.2)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      <i
                        className={`${step.icon} ${currentStep >= step.num
                          ? "text-white"
                          : "text-white-50"
                          }`}
                        style={{ fontSize: "1.2rem" }}
                      ></i>
                      <div
                        className={`small mt-1 ${currentStep >= step.num
                          ? "text-white fw-semibold"
                          : "text-white-50"
                          }`}
                      >
                        {step.label}
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col lg={12}>
          <Card className="border-0 shadow-sm">
            <Card.Body style={{ padding: "1rem" }}>
              <Form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div
                        className="bg-info-gradient rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                        }}
                      >
                        <i className="ri-user-line text-white"></i>
                      </div>
                      <h5 className="mb-0 fw-bold text-dark">
                        Personal Information
                      </h5>
                    </div>

                    <Row className="">
                      <Col md={12}>
                        <div className="text-center">
                          <div className="position-relative d-inline-block">
                            <img
                              src={imagePreview || emptyUserImage}
                              alt="Profile Preview"
                              className="rounded-circle border border-3 border-primary shadow"
                              style={{
                                objectFit: "cover",
                                height: "120px",
                                width: "120px",
                              }}
                            />
                            <label
                              htmlFor="profileImage"
                              className="position-absolute bottom-0 end-0 btn btn-sm rounded-circle shadow bg-primary-gradient border-0"
                              style={{
                                width: "36px",
                                height: "36px",
                                padding: "0",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                              }}
                            >
                              <i className="ri-camera-line text-white"></i>
                            </label>
                            <input
                              type="file"
                              id="profileImage"
                              accept="image/*"
                              onChange={handleImageChange}
                              style={{ display: "none" }}
                            />
                          </div>
                          <p className="text-muted mt-2 small">
                            Click camera icon to upload photo
                          </p>
                        </div>
                      </Col>
                    </Row>

                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Full Name <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-user-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="name"
                              value={values.name}
                              onChange={handleChange}
                              isInvalid={touched.name && errors.name}
                              placeholder="Enter full name"
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.name}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Email Address <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-mail-line text-info"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="email"
                              name="email"
                              value={values.email}
                              onChange={handleChange}
                              isInvalid={touched.email && errors.email}
                              placeholder="employee@company.com"
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.email}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Gender
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-men-line text-secondary"></i>
                            </InputGroup.Text>
                            <Form.Select
                              name="gender"
                              value={values.gender}
                              onChange={handleChange}
                              isInvalid={touched.gender && errors.gender}
                              className="border-start-0"
                            >
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                              {errors.gender}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Date of Birth <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-cake-2-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="date"
                              name="dateOfBirth"
                              value={values.dateOfBirth}
                              onChange={handleChange}
                              isInvalid={
                                touched.dateOfBirth && errors.dateOfBirth
                              }
                              max={moment().format("YYYY-MM-DD")}
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.dateOfBirth}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Phone Number
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-phone-line text-success"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="phone"
                              value={values.phone}
                              onChange={handleChange}
                              isInvalid={touched.phone && errors.phone}
                              placeholder="03001234567 (11 digits)"
                              maxLength={11}
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.phone}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Attendance Id <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-money-dollar-circle-line text-success"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="number"
                              name="attendanceId"
                              value={values.attendanceId}
                              onChange={handleChange}
                              isInvalid={
                                touched.attendanceId && errors.attendanceId
                              }
                              placeholder="0"
                              min="0"
                              step="1"
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.attendanceId}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-4">
                      <div
                        className="bg-secondary-gradient rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                        }}
                      >
                        <i className="ri-briefcase-line text-white"></i>
                      </div>
                      <h5 className="mb-0 fw-bold text-dark">
                        Employment Information
                      </h5>
                    </div>

                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Role <span className="text-danger">*</span>
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-user-settings-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Select
                              isInvalid={touched.role && errors.role}
                              className="border-start-0"
                              onChange={handleChange}
                              value={values.role}
                              name="role"
                            >
                              <option value="employee">Employee</option>
                              <option value="hr">HR</option>
                              <option value="admin">Admin</option>
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                              {errors.role}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Department
                            {values.role === "employee" && (
                              <span className="text-danger">*</span>
                            )}
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-building-line text-info"></i>
                            </InputGroup.Text>
                            <Form.Select
                              isInvalid={
                                touched.departmentId && errors.departmentId
                              }
                              disabled={values.role !== "employee"}
                              value={values.departmentId}
                              className="border-start-0"
                              onChange={handleChange}
                              name="departmentId"
                            >
                              <option value="">Select Department</option>
                              {departmentOptions?.map((option) => (
                                <option
                                  key={option?.value}
                                  value={option?.value}
                                >
                                  {option?.label}
                                </option>
                              ))}
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                              {errors.departmentId}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Position/Title
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-briefcase-4-line text-warning"></i>
                            </InputGroup.Text>
                            <Form.Control
                              isInvalid={touched.position && errors.position}
                              placeholder="e.g., Senior Developer, Manager"
                              className="border-start-0"
                              onChange={handleChange}
                              value={values.position}
                              name="position"
                              type="text"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.position}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Hire Date
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-calendar-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="date"
                              name="hireDate"
                              value={values.hireDate}
                              onChange={handleChange}
                              isInvalid={touched.hireDate && errors.hireDate}
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.hireDate}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Bonus Pool
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-hand-coin-line text-success fs-5"></i>
                            </InputGroup.Text>
                            <Form.Check
                              className="mt-2 ms-3"
                              type="checkbox"
                              label="Enable Bonus Pool"
                              name="defferedCut"
                              checked={values.defferedCut}
                              onChange={(e) => {
                                handleChange(e);

                                if (!e.target.checked) {
                                  setFieldValue("salary", 0);
                                }
                              }}
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.salary}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-4">
                      <div
                        className="bg-warning-gradient rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                        }}
                      >
                        <i className="ri-file-list-line text-white"></i>
                      </div>
                      <h5 className="mb-0 fw-bold text-dark">
                        Additional Information
                      </h5>
                    </div>

                    <Row className="g-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Address
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-map-pin-line text-danger"></i>
                            </InputGroup.Text>
                            <Form.Control
                              isInvalid={touched.address && errors.address}
                              className="border-start-0"
                              placeholder="Full address"
                              onChange={handleChange}
                              value={values.address}
                              name="address"
                              as="textarea"
                              rows={1}
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.address}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Country
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-end-0">
                              <i className="ri-global-line text-info"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="country"
                              value={values.country}
                              onChange={handleChange}
                              isInvalid={touched.country && errors.country}
                              placeholder="Pakistan"
                              className="border-start-0"
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.country}
                            </Form.Control.Feedback>
                          </InputGroup>
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <div className="border-top pt-3 mt-2">
                          <h6 className="fw-bold mb-3 text-dark">
                            <i className="ri-contacts-line text-warning me-2"></i>
                            Emergency Contact
                          </h6>
                          <Row className="g-3">
                            <Col md={4}>
                              <Form.Group>
                                <Form.Label className="fw-semibold">
                                  Contact Name
                                </Form.Label>
                                <Form.Control
                                  type="text"
                                  name="emergencyContactName"
                                  value={values.emergencyContactName}
                                  onChange={handleChange}
                                  isInvalid={
                                    touched.emergencyContactName &&
                                    errors.emergencyContactName
                                  }
                                  placeholder="Full name"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.emergencyContactName}
                                </Form.Control.Feedback>
                              </Form.Group>
                            </Col>

                            <Col md={4}>
                              <Form.Group>
                                <Form.Label className="fw-semibold">
                                  Relationship
                                </Form.Label>
                                <Form.Control
                                  type="text"
                                  name="emergencyContactRelationship"
                                  value={values.emergencyContactRelationship}
                                  onChange={handleChange}
                                  isInvalid={
                                    touched.emergencyContactRelationship &&
                                    errors.emergencyContactRelationship
                                  }
                                  placeholder="e.g., Father, Mother, Spouse"
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.emergencyContactRelationship}
                                </Form.Control.Feedback>
                              </Form.Group>
                            </Col>

                            <Col md={4}>
                              <Form.Group>
                                <Form.Label className="fw-semibold">
                                  Contact Phone
                                </Form.Label>
                                <Form.Control
                                  type="text"
                                  name="emergencyContactPhone"
                                  value={values.emergencyContactPhone}
                                  onChange={handleChange}
                                  isInvalid={
                                    touched.emergencyContactPhone &&
                                    errors.emergencyContactPhone
                                  }
                                  placeholder="03001234567"
                                  maxLength={11}
                                />
                                <Form.Control.Feedback type="invalid">
                                  {errors.emergencyContactPhone}
                                </Form.Control.Feedback>
                              </Form.Group>
                            </Col>
                          </Row>
                        </div>
                      </Col>
                    </Row>
                  </div>
                )}

                {currentStep === 4 && (
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-4">
                      <div
                        className="bg-primary-gradient rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                        }}
                      >
                        <i className="ri-checkbox-circle-line text-white"></i>
                      </div>
                      <h5 className="mb-0 fw-bold text-dark">
                        Review Employee Information
                      </h5>
                    </div>

                    <div className="p-4 rounded bg-light">
                      <Row className="g-4">
                        <Col md={12} className="text-center">
                          <img
                            src={imagePreview || emptyUserImage}
                            alt="Profile"
                            className="rounded-circle border border-3 border-primary shadow"
                            style={{
                              width: "100px",
                              height: "100px",
                              objectFit: "cover",
                            }}
                          />
                        </Col>

                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Name</small>
                            <div className="fw-semibold text-dark">
                              {values.name || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Email</small>
                            <div className="fw-semibold text-dark">
                              {values.email || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Gender</small>
                            <div className="fw-semibold text-dark">
                              {values.gender || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Date of Birth</small>
                            <div className="fw-semibold text-dark">
                              {values.dateOfBirth
                                ? moment(values.dateOfBirth).format(
                                  "MMM DD, YYYY"
                                )
                                : "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Phone</small>
                            <div className="fw-semibold text-dark">
                              {values.phone || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Role</small>
                            <div>
                              <span className="badge bg-primary-gradient">
                                {values.role}
                              </span>
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Department</small>
                            <div className="fw-semibold text-dark">
                              {values.departmentId || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Position</small>
                            <div className="fw-semibold text-dark">
                              {values.position || "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Hire Date</small>
                            <div className="fw-semibold text-dark">
                              {moment(values.hireDate).format("MMM DD, YYYY")}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Salary</small>
                            <div className="fw-semibold text-dark">
                              {values.salary
                                ? `PKR ${parseFloat(
                                  values.salary
                                ).toLocaleString()}`
                                : "N/A"}
                            </div>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="p-2 rounded bg-white">
                            <small className="text-muted">Bonus Pool</small>
                            <div className="fw-semibold text-dark">
                              {values.defferedCut ? "Enabled" : "Disabled"}
                            </div>
                          </div>
                        </Col>
                        {values.emergencyContactName && (
                          <Col md={12} className="border-top pt-3 mt-2">
                            <div className="p-2 rounded bg-white">
                              <small className="text-muted">
                                Emergency Contact
                              </small>
                              <div className="fw-semibold text-dark">
                                {values.emergencyContactName} (
                                {values.emergencyContactRelationship}) -{" "}
                                {values.emergencyContactPhone}
                              </div>
                            </div>
                          </Col>
                        )}
                      </Row>
                    </div>
                  </div>
                )}

                <div className="d-flex justify-content-between mt-4 pt-4 border-top">
                  <Button
                    variant=""
                    className="px-4 bg-secondary text-white border-0"
                    disabled={currentStep === 1 || loading}
                    style={{ minWidth: "120px" }}
                    onClick={handlePrevious}
                  >
                    <i className="ri-arrow-left-line me-2"></i>
                    Previous
                  </Button>

                  {currentStep < 4 ? (
                    <Button
                      className="px-4 bg-primary-gradient border-0 text-white"
                      style={{ minWidth: "120px" }}
                      onClick={handleNext}
                      variant=""
                    >
                      Next
                      <i className="ri-arrow-right-line ms-2"></i>
                    </Button>
                  ) : (
                    <Button
                      className="px-4 bg-success-gradient border-0 text-white"
                      style={{ minWidth: "180px" }}
                      disabled={loading}
                      type="submit"
                      variant=""
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Adding Employee...
                        </>
                      ) : (
                        <>
                          <i className="ri-user-add-line me-2"></i>
                          Add Employee
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default EmployeeAddScreen;
