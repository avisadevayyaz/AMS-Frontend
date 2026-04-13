import emptyUserImage from "../../../../../assets/images/brand-logos/user.png";
import { calculateAge, getWorkExperience } from "../../../../../utils/utils";
import { Card, Row, Col, Badge, Button, Spinner } from "react-bootstrap";
import Pageheader from "../../../../pageheader/pageheader";
import { Link, useNavigate } from "react-router-dom";
import moment from "moment";
import React from "react";

const EmployeeProfileScreen = ({ userLoader, user }) => {
  const navigate = useNavigate();
  if (userLoader) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "60vh" }}
      >
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <p className="mt-3 text-muted">Loading employee profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-5">
        <i className="ri-user-line text-muted" style={{ fontSize: "4rem" }}></i>
        <h5 className="mt-3 text-muted">Employee not found</h5>
        <p className="text-muted">
          The requested employee profile could not be loaded.
        </p>
      </div>
    );
  }

  return (
    <>
      <Row className="">
        <Col md={1} className="pt-2">
          <Link onClick={() => navigate(-1)}>
            <i
              style={{ fontSize: "30px" }}
              className="bi text-primary bi-arrow-left-circle text-xl"
            ></i>
          </Link>
        </Col>
        <Col md={11}>
          <Pageheader
            title="Employee Profile"
            heading="Employee"
            active="Profile Details"
          />
        </Col>
      </Row>

      <Row className="">
        <Col lg={12}>
          <Card className="border-0 shadow-sm">
            <Card.Body
              className="bg-primary-gradient text-white"
              style={{ borderRadius: "12px" }}
            >
              <Row className="align-items-center">
                <Col md={1}>
                  <div className="position-relative">
                    <img
                      src={user?.profileUrl || emptyUserImage}
                      alt="Profile"
                      className="rounded-circle border border-3 border-white shadow"
                      style={{
                        objectFit: "cover",
                        height: "80px",
                        width: "80px",
                      }}
                    />
                  </div>
                </Col>
                <Col md={9}>
                  <div className="">
                    <h5 className="mb-1 text-white fw-bold">
                      <i className="ri-user-line me-2"></i>
                      {user.name}
                    </h5>
                    <p className="mb-2 text-white-50">
                      <i className="ri-mail-line me-2"></i>
                      {user.email}
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      <Badge className="bg-success-gradient px-3 py-2">
                        <i className="ri-building-line me-1"></i>
                        {user.departmentId?.name}
                      </Badge>
                      <Badge className="bg-info-gradient px-3 py-2">
                        <i className="ri-calendar-line me-1"></i>
                        Joined : {moment(user.hireDate).format("DD MMM YYYY")}
                      </Badge>
                      <Badge
                        className={`bg-${user.status === "active"
                            ? "success"
                            : user.status === "suspended"
                              ? "warning"
                              : "danger"
                          }-gradient px-3 py-2`}
                      >
                        <i
                          className={`ri-${user.status === "active"
                              ? "check"
                              : user.status === "suspended"
                                ? "close"
                                : "warning"
                            }-line me-1`}
                        ></i>
                        {user.status === "active"
                          ? "Active"
                          : user.status === "suspended"
                            ? "Suspended"
                            : "Inactive"}
                      </Badge>
                    </div>
                  </div>
                </Col>

                <Col md={2}>
                  <div className="d-flex gap-2">
                    <Button
                      variant=""
                      className="btn btn-light btn-sm w-75"
                      style={{
                        border: "1px solid rgba(255,255,255,0.3)",
                        background: "rgba(255,255,255,0.2)",
                        borderRadius: "8px",
                        color: "white",
                      }}
                    >
                      <i className="ri-download-line me-1"></i>
                      Export
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header
              className="bg-white border-0"
              style={{ padding: "1.5rem 1.5rem 0 1.5rem" }}
            >
              <div className="d-flex align-items-center gap-2">
                <div
                  className="bg-primary-gradient rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                    background:
                      "linear-gradient(135deg, #3498db 0%, #5dade2 100%)",
                  }}
                >
                  <i className="ri-user-line text-white"></i>
                </div>
                <h5 className="mb-0 fw-bold text-dark">Personal Information</h5>
              </div>
            </Card.Header>
            <Card.Body style={{ padding: "1.5rem" }}>
              <Row className="g-3">
                <Col xs={12}>
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded"
                    style={{ background: "#f8f9fa" }}
                  >
                    <i className="ri-user-line text-primary fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Full Name</small>
                      <span className="fw-semibold text-dark">{user.name}</span>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded"
                    style={{ background: "#f8f9fa" }}
                  >
                    <i className="ri-mail-line text-info fs-4"></i>
                    <div>
                      <small className="text-muted d-block">
                        Email Address
                      </small>
                      <span className="fw-semibold text-dark">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded"
                    style={{ background: "#f8f9fa" }}
                  >
                    <i
                      className={`ri-${user.gender === "male" ? "men" : "women"
                        }-line text-warning fs-4`}
                    ></i>
                    <div>
                      <small className="text-muted d-block">Gender</small>
                      <span className="fw-semibold text-dark capitalize">
                        {user.gender}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded"
                    style={{ background: "#f8f9fa" }}
                  >
                    <i className="ri-phone-line text-success fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Phone Number</small>
                      <span className="fw-semibold text-dark">
                        {user.phone}
                      </span>
                    </div>
                  </div>
                </Col>
                <Col xs={12}>
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded"
                    style={{ background: "#f8f9fa" }}
                  >
                    <i className="ri-map-pin-line text-danger fs-4"></i>
                    <div style={{ fontSize: "0.9rem", fontWeight: "500" }}>
                      {user?.address && <div>{user.address}</div>}
                      {user?.country && (
                        <div
                          className="text-muted"
                          style={{ fontSize: "0.8rem" }}
                        >
                          {user.country}
                        </div>
                      )}
                      {!user?.address && !user?.country && <span>N/A</span>}
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header
              className="bg-white border-0"
              style={{ padding: "1.5rem 1.5rem 0 1.5rem" }}
            >
              <div className="d-flex align-items-center gap-2">
                <div
                  className="bg-info-gradient rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px" }}
                >
                  <i className="ri-briefcase-line text-white"></i>
                </div>
                <h5 className="mb-0 fw-bold text-dark">
                  Employment Information
                </h5>
              </div>
            </Card.Header>

            <Card.Body style={{ padding: "1.5rem" }}>
              <Row className="g-3">

                <Col xs={12}>
                  <div className="d-flex align-items-center gap-3 p-3 rounded bg-light">
                    <i className="ri-building-line text-primary fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Department</small>
                      <span className="fw-semibold text-dark">
                        {user.departmentId?.name}
                      </span>
                      <small className="text-muted d-block" style={{ fontSize: "0.8rem" }}>
                        {user.departmentId?.description}
                      </small>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className="d-flex align-items-center gap-3 p-3 rounded bg-light">
                    <i className="ri-user-settings-line text-info fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Role</small>
                      <Badge className="bg-info-gradient px-3 py-1">
                        {user.role}
                      </Badge>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className="d-flex align-items-center gap-3 p-3 rounded bg-light">
                    <i className="ri-calendar-line text-warning fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Hire Date</small>
                      <span className="fw-semibold text-dark">
                        {moment(user.hireDate).format("MMM DD, YYYY")}
                      </span>
                      <small className="text-muted d-block" style={{ fontSize: "0.8rem" }}>
                        {getWorkExperience(user.hireDate)}
                      </small>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className="d-flex align-items-center gap-3 p-3 rounded bg-light">
                    <i className="ri-shield-check-line text-success fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Status</small>
                      <Badge
                        className={`bg-${user.status === "active"
                            ? "success"
                            : user.status === "suspended"
                              ? "warning"
                              : "danger"
                          }-gradient px-3 py-1`}
                      >
                        {user.status}
                      </Badge>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className="d-flex align-items-center gap-3 p-3 rounded bg-light">
                    <i className="ri-money-dollar-circle-line text-success fs-4"></i>
                    <div>
                      <small className="text-muted d-block">Total Salary</small>
                      <span className="fw-bold text-dark">
                        PKR {user.totalSalary?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </Col>

                <Col xs={12}>
                  <div className="p-3 rounded bg-light">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <i className="ri-leaf-line text-success fs-4"></i>
                      <small className="fw-semibold text-dark">
                        Leaves Summary
                      </small>
                    </div>

                    <small className="text-muted d-block">
                      Total Allowed: <b>{user.totalLeavesAllowed}</b>
                    </small>

                    {/* Status wise */}
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      <Badge bg="success">
                        Approved: {user.leavesTaken?.approved || 0}
                      </Badge>
                      <Badge bg="warning">
                        Pending: {user.leavesTaken?.pending || 0}
                      </Badge>
                      <Badge bg="danger">
                        Rejected: {user.leavesTaken?.rejected || 0}
                      </Badge>
                      <Badge bg="secondary">
                        Cancelled: {user.leavesTaken?.cancelled || 0}
                      </Badge>
                    </div>

                    {/* Leave Types */}
                    <div className="mt-3">
                      <small className="fw-semibold text-dark d-block mb-2">
                        Leave Types
                      </small>

                      <div className="d-flex flex-wrap gap-2">
                        <Badge bg="info">
                          Sick: {user.leavesByType?.sick || 0}
                        </Badge>
                        <Badge bg="primary">
                          Casual: {user.leavesByType?.casual || 0}
                        </Badge>
                        <Badge bg="success">
                          Annual: {user.leavesByType?.annual || 0}
                        </Badge>
                        <Badge bg="warning">
                          Maternity: {user.leavesByType?.maternity || 0}
                        </Badge>
                        <Badge bg="secondary">
                          Paternity: {user.leavesByType?.paternity || 0}
                        </Badge>
                        <Badge bg="dark">
                          Bereavement: {user.leavesByType?.bereavement || 0}
                        </Badge>
                        <Badge bg="light" text="dark">
                          Other: {user.leavesByType?.other || 0}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Col>


              </Row>
            </Card.Body>
          </Card>
        </Col>


        <Col lg={12} className="pt-4">
          <Card className="border-0 shadow-sm">
            <Card.Header
              className="bg-white border-0"
              style={{ padding: "1.5rem 1.5rem 0 1.5rem" }}
            >
              <div className="d-flex align-items-center gap-2">
                <div
                  className="bg-warning-gradient rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "40px",
                    height: "40px",
                  }}
                >
                  <i className="ri-information-line text-white"></i>
                </div>
                <h5 className="mb-0 fw-bold text-dark">
                  Additional Information
                </h5>
              </div>
            </Card.Header>
            <Card.Body style={{ padding: "1.5rem" }}>
              <Row className="g-3">
                <Col md={4}>
                  <div
                    className="text-center p-4 rounded"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                    }}
                  >
                    <i
                      className="ri-cake-2-line text-primary"
                      style={{ fontSize: "2rem" }}
                    ></i>
                    <h6 className="mt-2 mb-1 fw-bold">Birthday</h6>
                    <p className="mb-1 text-muted">
                      {moment(user.dateOfBirth).format("MMM DD, YYYY")}
                    </p>
                    <Badge className="bg-info-gradient">
                      {calculateAge(user.dateOfBirth)} years old
                    </Badge>
                  </div>
                </Col>
                <Col md={4}>
                  <div
                    className="text-center p-4 rounded"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                    }}
                  >
                    <i
                      className="ri-time-line text-success"
                      style={{ fontSize: "2rem" }}
                    ></i>
                    <h6 className="mt-2 mb-1 fw-bold">Work Experience</h6>
                    <p className="mb-1 text-muted">
                      Since {moment(user.hireDate).format("MMM YYYY")}
                    </p>
                    <Badge className="bg-success-gradient">
                      {getWorkExperience(user.hireDate)}
                    </Badge>
                  </div>
                </Col>
                <Col md={4}>
                  <div
                    className="text-center p-4 rounded"
                    style={{
                      background:
                        "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                    }}
                  >
                    <i
                      className="ri-calendar-check-line text-warning"
                      style={{ fontSize: "2rem" }}
                    ></i>
                    <h6 className="mt-2 mb-1 fw-bold">Last Updated</h6>
                    <p className="mb-1 text-muted">
                      {moment(user.updatedAt).format("MMM DD, YYYY")}
                    </p>
                    <Badge className="bg-warning-gradient">
                      {moment(user.updatedAt).fromNow()}
                    </Badge>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default EmployeeProfileScreen;
