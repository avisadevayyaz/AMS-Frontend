import { useState } from "react";
import React from "react";
import {
  Card,
  Row,
  Col,
  Button,
  InputGroup,
  Form,
  Badge,
} from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";

const SettingsProfileScreen = ({
  hasImageChanged,
  handleImageChange,
  departmentOptions,
  passwordLoader,
  setIsEditing,
  imagePreview,
  handleChange,
  handleSubmit,
  userLoader,
  handleBlur,
  IsEditing,
  canEdit,
  isAdmin,
  touched,
  errors,
  values,
  user,
  isPasswordEditing,
  setIsPasswordEditing,
}) => {
  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  const isPasswordDirty =
    values.oldPassword !== "" ||
    values.newPassword !== "" ||
    values.confirmPassword !== "";

  const togglePassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  const isProfileDirty =
    (values.name || "") !== (user?.name || "") ||
    (values.email || "") !== (user?.email || "") ||
    (values.phone || "") !== (user?.phone || "") ||
    (values.dateOfBirth ? new Date(values.dateOfBirth).toISOString() : "") !==
    (user?.dateOfBirth ? new Date(user.dateOfBirth).toISOString() : "") ||
    (values.address || "") !== (user?.address || "") ||
    (values.country || "") !== (user?.country || "") ||
    (values.position || "") !== (user?.position || "") ||
    (values.departmentId || "") !== (user?.departmentId?._id || "") ||
    (values.hireDate ? new Date(values.hireDate).toISOString() : "") !==
    (user?.hireDate ? new Date(user.hireDate).toISOString() : "") ||
    (values.salary || 0) !== (user?.salary || 0) ||
    (values.role || "") !== (user?.role || "") ||
    (values.attendanceId || "") !== (user?.attendanceId || "") ||
    (values.emergencyContact?.name || "") !==
    (user?.emergencyContact?.name || "") ||
    (values.emergencyContact?.relationship || "") !==
    (user?.emergencyContact?.relationship || "") ||
    (values.emergencyContact?.phone || "") !==
    (user?.emergencyContact?.phone || "") ||
    user?.emergencyContact?.phone ||
    "" ||
    hasImageChanged ||
    isPasswordDirty;

  return (
    <div>
      <Form onSubmit={handleSubmit}>
        <Card className=" shadow-sm mt-2  ">
          <Row className="mb-">
            <Col>
              <Card className="border-0 shadow-s rounded-3 bg-primary">
                <Card.Body className="p-4">
                  <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                    <div className="d-flex gap-2 flex-column flex-sm-row w-100 w-md-auto align-items-center">
                      <div className="position-relative">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                          style={{
                            width: "80px",
                            height: "80px",
                            background: "rgba(255,255,255,0.2)",
                            fontSize: "2rem",
                            overflow: "hidden",
                          }}
                        >
                          {user?.profileUrl ? (
                            <img
                              src={user?.profileUrl}
                              alt="Profile Preview"
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                              }}
                            />
                          ) : (
                            <i className="ri-user-3-line text-white"></i>
                          )}
                        </div>

                        <div
                          className="position-absolute bottom-0 end-0 rounded-circle shadow bg-primary border-0"
                          style={{
                            width: "28px",
                            height: "28px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            overflow: "hidden",
                            padding: 0,
                          }}
                        >
                          <input
                            type="file"
                            id="profileImage"
                            accept="image/*"
                            onChange={handleImageChange}
                            disabled={!IsEditing}
                            style={{
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%",
                              height: "100%",
                              opacity: 0,
                              cursor: IsEditing ? "pointer" : "not-allowed",
                              zIndex: 2,
                            }}
                          />

                          <i
                            className="ri-pencil-line text-white"
                            style={{
                              fontSize: "0.8rem",
                              pointerEvents: "auto",
                              pointerEvents: "none",
                              zIndex: 3,
                            }}
                          ></i>
                        </div>
                      </div>

                      <div className="text-white">
                        <h2 className="mb-1 fw-bold text-white">
                          {user?.name}
                        </h2>
                        <p className="mb-1">{user?.position}</p>
                        <Badge bg="light" text="dark">
                          {user?.status.charAt(0).toUpperCase() +
                            user?.status.slice(1)}
                        </Badge>
                      </div>
                    </div>

                    <div className=" d-flex justify-content-end gap-2 flex-column flex-sm-row w-100 w-md-auto">
                      <Button
                        variant={IsEditing ? "info" : "outline-light"}
                        className={`fw-semibold px-3 ${IsEditing ? "text-white" : "text-muted"
                          }`}
                        onClick={() => setIsEditing((prev) => !prev)}
                        style={{
                          transition: "0.3s",
                          boxShadow: IsEditing
                            ? "0px 0px 10px rgba(0, 255, 100, 0.5)"
                            : "none",
                        }}
                      >
                        <i className="ri-edit-line me-2"></i>
                        {IsEditing ? "Editing..." : "Edit Profile"}
                      </Button>

                      <Button
                        href="#updatepassword"
                        variant={
                          isPasswordEditing ? "warning" : "outline-light"
                        }
                        className={`fw-semibold px-3 ${isPasswordEditing ? "text-white" : "text-muted"
                          }`}
                        onClick={() => setIsPasswordEditing((prev) => !prev)}
                      >
                        <i className="ri-lock-line me-2"></i>{" "}
                        {isPasswordEditing
                          ? "Cancel Password Change"
                          : "Change Password"}
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mx-2 g- w-100">
            <Col xs={12} sm={12} md={isAdmin ? 12 : 6} lg={isAdmin ? 12 : 6}>
              <Card className="border-0 shadow-sm rounded-3 h-100">
                <Card.Header className="bg-white border-0 p- pb-0">
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center bg-primary "
                      style={{
                        width: "40px",
                        height: "40px",

                        color: "white",
                        fontSize: "1.2rem",
                      }}
                    >
                      <i className="ri-user-line bg-primary "></i>
                    </div>
                    <h5 className="mb-0 fw-bold">Personal Information</h5>
                  </div>
                </Card.Header>
                <Card.Body className="p-4">
                  <Row className="g-3 mb-3">
                    <Col md={isAdmin ? 6 : 12} sm={12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Full Name
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-user-line text-primary"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            name="name"
                            value={values?.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={!canEdit("name")}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>

                    <Col md={isAdmin ? 6 : 12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Email
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-mail-line text-info"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="email"
                            name="email"
                            value={values?.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={!canEdit("email")}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="g-3 mb-3">
                    <Col md={isAdmin ? 6 : 12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Phone Number
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-phone-line text-success"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            name="phone"
                            value={values?.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={!canEdit("phone")}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>

                    <Col md={isAdmin ? 6 : 12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Date of Birth
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-calendar-line text-warning"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            name="dateOfBirth"
                            value={formatDate(values?.dateOfBirth)}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={true}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="g-3 mb-3">
                    <Col md={isAdmin ? 6 : 12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Address
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-map-pin-line text-danger"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            name="address"
                            value={values?.address || "Address not provided"}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={!canEdit("address")}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>

                    <Col md={isAdmin ? 6 : 12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold small text-muted mb-2">
                          Country
                        </Form.Label>
                        <InputGroup>
                          <InputGroup.Text className="bg-light border-0">
                            <i className="ri-global-line text-secondary"></i>
                          </InputGroup.Text>
                          <Form.Control
                            type="text"
                            name="country"
                            value={values?.country}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            disabled={!canEdit("country")}
                            className="border-0 bg-light"
                          />
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>

            {!isAdmin && (
              <Col xs={12} sm={12} md={6} lg={6}>
                <Card className="border-0 shadow-sm rounded-3 h-100">
                  <Card.Header className="bg-white border-0 p- pb-0">
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center bg-green"
                        style={{
                          width: "40px",
                          height: "40px",

                          color: "white",
                          fontSize: "1.2rem",
                        }}
                      >
                        <i className="ri-briefcase-line"></i>
                      </div>
                      <h5 className="mb-0 fw-bold">Work Information</h5>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-4">
                    <Row className="g-3 mb-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Position
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-briefcase-2-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="postion"
                              value={
                                values?.position || "Position not assigned"
                              }
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("position")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="g-3 mb-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Department
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light ">
                              <i className="ri-building-line text-info"></i>
                            </InputGroup.Text>

                            <Form.Select
                              value={values?.departmentId}
                              name="departmentId"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("departmentId")}
                            >
                              <option value="">Select Department</option>
                              {departmentOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </Form.Select>
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="g-3 mb-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Hire Date
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-calendar-check-line text-success"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="hireDate"
                              value={formatDate(values?.hireDate)}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("hireDate")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="g-3 mb-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Salary
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-money-dollar-circle-line text-warning"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="salary"
                              value={`$${values?.salary?.toLocaleString()}`}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("salary")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="g-3 mb-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Role
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-shield-line text-secondary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="role"
                              value={
                                values?.role?.charAt(0).toUpperCase() +
                                values?.role?.slice(1)
                              }
                              disabled={!canEdit("role")}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row className="g-3">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Attendance ID
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-id-card-line text-danger"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="attendanceId"
                              value={
                                values?.attendanceId ||
                                "No attendance ID assigned"
                              }
                              disabled={!canEdit("attendanceId")}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            )}
          </Row>

          {!isAdmin && (
            <Row className="m-2">
              <Col>
                <Card className="border-0 shadow-sm rounded-3">
                  <Card.Header className="bg-white border-0 p-4 pb-0">
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                          background: "#dc3545",
                          color: "white",
                          fontSize: "1.2rem",
                        }}
                      >
                        <i className="ri-phone-emergency-line"></i>
                      </div>
                      <h5 className="mb-0 fw-bold">Emergency Contact</h5>
                    </div>
                  </Card.Header>
                  <Card.Body className="p-4">
                    <Row className="g-3">
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Contact Name
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-user-line text-primary"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="emergencyContact.name"
                              value={
                                values?.emergencyContact?.name || "Not provided"
                              }
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("emergencyName")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Relationship
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-hearts-line text-danger"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name="emergencyContact.relationship"
                              value={
                                values?.emergencyContact?.relationship ||
                                "No relationship provided"
                              }
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("emergencyRelation")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                      <Col md={4}>
                        <Form.Group>
                          <Form.Label className="fw-semibold small text-muted mb-2">
                            Phone Number
                          </Form.Label>
                          <InputGroup>
                            <InputGroup.Text className="bg-light border-0">
                              <i className="ri-phone-line text-success"></i>
                            </InputGroup.Text>
                            <Form.Control
                              type="text"
                              name={"emergencyContact.phone"}
                              value={
                                values?.emergencyContact?.phone ||
                                "No phone number provided"
                              }
                              onChange={handleChange}
                              onBlur={handleBlur}
                              disabled={!canEdit("emergencyPhone")}
                              className="border-0 bg-light"
                            />
                          </InputGroup>
                        </Form.Group>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          <Row className="m-2">
            <Col className="d-flex justify-content-start ms-2">
              <Button
                type="submit"
                variant="primary"
                className="fw-semibold px-4"
                disabled={userLoader || !isProfileDirty}
              >
                <i className="ri-save-line me-2"></i>
                {userLoader ? (
                  <Smloader size="text-white spinner-border-sm" />
                ) : (
                  "Save Changes"
                )}
              </Button>
            </Col>
          </Row>
        </Card>

        <Row>
          <Col className=" shadow-sm">
            <Card className=" border-0 rounded-3 px-3 py-2">
              <Card.Header className="bg-white border-0  pb-0">
                <h3 className="fw-bold mb-1" id="updatepassword">
                  <i className="ri-lock-password-line me-2 text-primary"></i>
                  Update Password
                </h3>

                <p className="text-muted mb-4">
                  Please enter your current password and choose a new secure
                  password.
                </p>
              </Card.Header>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-muted">
                  Old Password
                </Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light border-0">
                    <i className="ri-lock-2-line text-primary"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type={showPassword.oldPassword ? "text" : "password"}
                    placeholder="Enter old password"
                    className="border-0 bg-light"
                    name="oldPassword"
                    value={values.oldPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={!canEdit("oldPassword")}
                  />
                  <Button
                    variant="light"
                    type="button"
                    className="border-0"
                    onClick={() => togglePassword("oldPassword")}
                    style={{ zIndex: 0 }}
                  >
                    <i
                      className={
                        showPassword.oldPassword
                          ? "ri-eye-line"
                          : "ri-eye-off-line"
                      }
                    ></i>
                  </Button>
                  {touched.oldPassword && errors.oldPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.oldPassword}
                    </div>
                  )}
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-muted">
                  New Password
                </Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light border-0">
                    <i className="ri-key-line text-success"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type={showPassword.newPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    className="border-0 bg-light"
                    name="newPassword"
                    value={values.newPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={!canEdit("newPassword")}
                  />
                  <Button
                    variant="light"
                    type="button"
                    className="border-0"
                    onClick={() => togglePassword("newPassword")}
                    style={{ zIndex: 0 }}
                  >
                    <i
                      className={
                        showPassword.newPassword
                          ? "ri-eye-line"
                          : "ri-eye-off-line"
                      }
                    ></i>
                  </Button>

                  {touched.newPassword && errors.newPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.newPassword}
                    </div>
                  )}
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold text-muted">
                  Confirm Password
                </Form.Label>
                <InputGroup>
                  <InputGroup.Text className="bg-light border-0">
                    <i className="ri-check-double-line text-info"></i>
                  </InputGroup.Text>
                  <Form.Control
                    type={showPassword.confirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    className="border-0 bg-light"
                    name="confirmPassword"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={!canEdit("confirmPassword")}
                  />
                  <Button
                    variant="light"
                    type="button"
                    className="border-0"
                    onClick={() => togglePassword("confirmPassword")}
                    style={{ zIndex: 0 }}
                  >
                    <i
                      className={
                        showPassword.confirmPassword
                          ? "ri-eye-line"
                          : "ri-eye-off-line"
                      }
                    ></i>
                  </Button>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.confirmPassword}
                    </div>
                  )}
                </InputGroup>
              </Form.Group>

              {/* <Button
                type="submit"
                variant="primary"
                className="w-40 fw-semibold"
                disabled={!isPasswordDirty}
                style={{ width: "200px" }}
              >
                <i className="ri-refresh-line me-2"></i>
                {passwordLoader ? (
                  <Smloader size="text-white spinner-border-sm" />
                ) : (
                  "Update Password"
                )}
              </Button> */}

              <Row className="m-">
                <Col className="d-flex justify-content-start ms-">
                  <Button
                    type="submit"
                    variant="primary"
                    className="fw-semibold px-3"
                    disabled={!isPasswordDirty || passwordLoader}
                  >
                    <i className="ri-refresh-line me-2"></i>
                    {passwordLoader ? (
                      <Smloader size="text-white spinner-border-sm" />
                    ) : (
                      "Update Password"
                    )}
                  </Button>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default SettingsProfileScreen;
