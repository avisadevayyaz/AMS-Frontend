import React from "react";
import {
  Card,
  Row,
  Col,
  Badge,
  Button,
  Table,
  ProgressBar,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import emptyUserImage from "../../../../../assets/images/brand-logos/user.png";
import moment from "moment";
import Pageheader from "../../../../pageheader/pageheader";
import Smloader from "../../../../common/smloader/smloader";
import { FaUserTie } from "react-icons/fa";

const DepartmentDetailsScreen = ({ detail, loader }) => {
  console.log("detail screen", detail);
  const DepartmentDetails = detail?.department;
  const stastdetail = detail?.stats;
  const employeesdetail = detail?.employees;
  console.log("employeesdetail", employeesdetail);
  const navigate = useNavigate();

  // Dummy Data
  const departmentData = {
    _id: "dept001",
    name: "Web Development",
    description:
      "Responsible for developing and maintaining web applications, websites, and web-based solutions for the company.",
    status: "active",
    createdAt: "2025-01-15T10:00:00.000Z",
    updatedAt: "2025-10-10T15:30:00.000Z",

    manager: {
      _id: "mgr001",
      name: "John Smith",
      email: "john.smith@company.com",
      phone: "03001234567",
      role: "manager",
      profileUrl: "",
      position: "Senior Manager",
    },

    createdBy: {
      _id: "hr001",
      name: "Sarah HR",
      email: "sarah.hr@company.com",
      role: "hr",
    },

    statistics: {
      totalEmployees: 15,
      activeEmployees: 12,
      inactiveEmployees: 2,
      suspendedEmployees: 1,
      totalSalary: 750000,
      avgTenure: 2.5,
    },

    employees: [
      {
        _id: "emp001",
        name: "Ayyaz Ahmed",
        email: "ayyaz@company.com",
        phone: "03065802752",
        profileUrl: "",
        role: "employee",
        position: "Senior Developer",
        status: "active",
        hireDate: "2023-05-15T00:00:00.000Z",
        salary: 60000,
      },
      {
        _id: "emp002",
        name: "Ali Hassan",
        email: "ali@company.com",
        phone: "03001234568",
        profileUrl: "",
        role: "employee",
        position: "Junior Developer",
        status: "active",
        hireDate: "2024-03-20T00:00:00.000Z",
        salary: 45000,
      },
      {
        _id: "emp003",
        name: "Fatima Khan",
        email: "fatima@company.com",
        phone: "03001234569",
        profileUrl: "",
        role: "employee",
        position: "UI/UX Designer",
        status: "active",
        hireDate: "2024-01-10T00:00:00.000Z",
        salary: 50000,
      },
      {
        _id: "emp004",
        name: "Ahmed Raza",
        email: "ahmed@company.com",
        phone: "03001234570",
        profileUrl: "",
        role: "employee",
        position: "Frontend Developer",
        status: "inactive",
        hireDate: "2023-08-22T00:00:00.000Z",
        salary: 55000,
      },
    ],
  };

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
            title="Department Details"
            heading="Department"
            active="Department Details"
          />
        </Col>
      </Row>

      {loader ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "100vh" }}
        >
          <div className="text-center">
            <Smloader size={"text-secondary spinner-border-md"} />
            <p className="mt-2 text-muted">Loading department...</p>
          </div>
        </div>
      ) : (
        <>
          <Row className="g-4 mb-4">
            <Col lg={12}>
              <Card className="border-0 shadow-sm">
                <Card.Body
                  className="bg-primary-gradient text-white"
                  style={{ borderRadius: "12px" }}
                >
                  <Row className="align-items-center">
                    <Col md={12}>
                      <div className="d-flex align-items-center gap-3">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center"
                          style={{
                            width: "80px",
                            height: "80px",
                            background: "rgba(255,255,255,0.2)",
                            border: "3px solid rgba(255,255,255,0.3)",
                          }}
                        >
                          <i
                            className="ri-building-line text-white"
                            style={{ fontSize: "2.5rem" }}
                          ></i>
                        </div>

                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-center flex-wrap">
                            <h2 className="mb-0 text-white fw-bold">
                              {DepartmentDetails?.name}
                            </h2>
                            <div className="d-flex flex-wrap gap-2">
                              <Badge
                                className="bg-success-gradient px-3 py-2"
                                style={{ fontSize: "0.85rem" }}
                              >
                                <i className="ri-check-line  me-1"></i>
                                {DepartmentDetails?.status}
                              </Badge>
                              <Badge
                                className="bg-white text-primary px-3 py-2"
                                style={{ fontSize: "0.85rem" }}
                              >
                                <i className="ri-calendar-line me-1"></i>
                                Created{" "}
                                {moment(DepartmentDetails?.createdAt).format(
                                  "MMM YYYY"
                                )}
                              </Badge>
                            </div>
                          </div>

                          {/* Description below */}
                          <p className="mb-3 text-white fs-6 mt-2">
                            {DepartmentDetails?.description}
                          </p>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="g-4 mb-4">
            <Col lg={6}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Header
                  className="bg-white border-0"
                  style={{ padding: "1.5rem 1.5rem 0 1.5rem" }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "40px",
                        height: "40px",
                        background:
                          "linear-gradient(135deg, #3498db 0%, #5dade2 100%)",
                      }}
                    >
                      <i className="ri-user-star-line text-white"></i>
                    </div>
                    <h5 className="mb-0 fw-bold text-dark">
                      Department Manager
                    </h5>
                  </div>
                </Card.Header>
                <Card.Body style={{ padding: "1.5rem" }}>
                  {DepartmentDetails?.manager ? (
                    <div className="text-center">
                      <img
                        src={
                          DepartmentDetails?.manager?.profileUrl ||
                          emptyUserImage
                        }
                        alt="Manager"
                        className="rounded-circle border border-3 border-info mb-3"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                        }}
                      />
                      <h5 className="fw-bold text-dark mb-1">
                        {DepartmentDetails?.manager?.name}
                      </h5>
                      <p className="text-muted mb-3">
                        {DepartmentDetails?.manager?.position}
                      </p>

                      <Row className="g-2">
                        <Col xs={12}>
                          <div className="p-2 rounded bg-light d-flex align-items-center gap-2">
                            <i className="ri-mail-line text-info"></i>
                            <small className="text-dark">
                              {DepartmentDetails?.manager?.email}
                            </small>
                          </div>
                        </Col>
                        <Col xs={12}>
                          <div className="p-2 rounded bg-light d-flex align-items-center gap-2">
                            <i className="ri-phone-line text-success"></i>
                            <small className="text-dark">
                              {DepartmentDetails?.manager?.phone}
                            </small>
                          </div>
                        </Col>
                        <Col xs={12}>
                          <div className="p-2 rounded bg-light d-flex align-items-center gap-2">
                            <i className="ri-user-settings-line text-warning"></i>
                            <small className="text-dark">
                              Role: {DepartmentDetails?.manager?.role}
                            </small>
                          </div>
                        </Col>
                      </Row>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i
                        className="ri-user-unfollow-line text-muted"
                        style={{ fontSize: "3rem" }}
                      ></i>
                      <p className="text-muted mt-2">No Manager Assigned</p>
                    </div>
                  )}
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
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "40px",
                        height: "40px",
                        background:
                          "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)",
                      }}
                    >
                      <i className="ri-user-add-line text-white"></i>
                    </div>
                    <h5 className="mb-0 fw-bold text-dark">Created By</h5>
                  </div>
                </Card.Header>
                <Card.Body style={{ padding: "1.5rem" }}>
                  <div
                    className="p- rounded"
                  // style={{
                  //   background:
                  //     "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                  // }}
                  >
                    <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center "
                        style={{
                          width: "100px",
                          height: "100px",
                          background:
                            "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)",
                          color: "white",
                          fontSize: "1.5rem",
                          fontWeight: "700",
                        }}
                      >
                        {DepartmentDetails?.createdBy.name
                          .charAt(0)
                          .toUpperCase()}
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-center">
                      <h6 className="fw-bold text-dark mb-3">
                        {DepartmentDetails?.createdBy?.name}
                      </h6>
                    </div>
                    <div>
                      <div className="p-2 rounded bg-light d-flex align-items-center gap-2 mb-2">
                        <i className="ri-mail-line text-info"></i>
                        <small className="text-dark">
                          {DepartmentDetails?.createdBy?.email}
                        </small>
                      </div>
                      <div className="p-2 rounded bg-light d-flex align-items-center gap-2">
                        <i className="ri-phone-line text-success"></i>
                        <small className="text-dark">
                          {DepartmentDetails?.createdBy?.phone}
                        </small>
                      </div>
                      <div className="mt-1 p-2 rounded bg-light d-flex align-items-center gap-2">
                        <FaUserTie className="text-info" />
                        <small className="text-dark">
                          {DepartmentDetails?.createdBy?.role}
                        </small>
                      </div>
                    </div>

                    <div className="border-top pt-3 mt-3">
                      {/* <Row className="g-2">
                        <Col xs={6}>
                          <small className="text-muted d-block">
                            Created Date
                          </small>
                          <div className="fw-semibold text-dark">
                            {moment(DepartmentDetails?.createdAt).format(
                              "MMM DD, YYYY"
                            )}
                          </div>
                        </Col>
                        <Col xs={6}>
                          <small className="text-muted d-block">
                            Last Updated
                          </small>
                          <div className="fw-semibold text-dark">
                            {moment(DepartmentDetails?.updatedAt).format(
                              "MMM DD, YYYY"
                            )}
                          </div>
                        </Col>
                      </Row> */}
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="g-4 mb-4">
            <Col lg={3} md={6}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div
                    className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      background:
                        "linear-gradient(135deg, #3498db 0%, #5dade2 100%)",
                    }}
                  >
                    <i
                      className="ri-team-line text-white"
                      style={{ fontSize: "1.5rem" }}
                    ></i>
                  </div>
                  <h3 className="fw-bold fs-4 text-dark mb-1">
                    {stastdetail?.totalEmployees}
                  </h3>
                  <p className="text-muted mb-0">Total Employees</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div
                    className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      background:
                        "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)",
                    }}
                  >
                    <i
                      className="ri-user-smile-line text-white"
                      style={{ fontSize: "1.5rem" }}
                    ></i>
                  </div>
                  <h3 className="fw-bold fs-4 text-dark mb-1">
                    {stastdetail?.activeEmployees}
                  </h3>
                  <p className="text-muted mb-0">Active Employees</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div
                    className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      background:
                        "linear-gradient(135deg, #e74c3c 0%, #ec7063 100%)",
                    }}
                  >
                    <i
                      className="ri-user-unfollow-line text-white"
                      style={{ fontSize: "1.5rem" }}
                    ></i>
                  </div>
                  <h3 className="fw-bold fs-4 text-dark mb-1">
                    {stastdetail?.inactiveEmployees}
                  </h3>
                  <p className="text-muted mb-0">Inactive Employees</p>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={3} md={6}>
              <Card className="border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div
                    className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      background:
                        "linear-gradient(135deg, #f39c12 0%, #f1c40f 100%)",
                    }}
                  >
                    <i
                      className="ri-money-dollar-circle-line text-white"
                      style={{ fontSize: "1.5rem" }}
                    ></i>
                  </div>
                  <h3 className="fw-bold fs-4 text-dark mb-1">
                    PKR {(stastdetail?.totalSalary / 1000).toFixed(0)}K
                  </h3>
                  <p className="text-muted mb-0">Total Salary</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={12}>
              <Card className="border-0 shadow-sm">
                <Card.Header
                  className="bg-primary-gradient text-white border-0"
                  style={{ padding: "1.5rem" }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="mb-1 fw-bold text-white">
                        <i className="ri-team-line me-2"></i>
                        Department Employees
                      </h5>
                      <small className="text-white-50">
                        Total: {employeesdetail?.length} employees
                      </small>
                    </div>
                    <Button
                      variant=""
                      size="sm"
                      onClick={() => navigate("/employees/add")}
                      className="bg-white text-secondary border-0"
                      style={{ borderRadius: "8px", fontWeight: "600" }}
                    >
                      <i className="ri-add-line me-1"></i>
                      Add Employee
                    </Button>
                  </div>
                </Card.Header>
                <Card.Body style={{ padding: "1.5rem" }}>
                  <div className="table-responsive">
                    <Table className="table text-nowrap border-0">
                      <thead>
                        <tr
                          style={{
                            background:
                              "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
                          }}
                        >
                          <th className="border-0 py-3">
                            <div className="d-flex align-items-center gap-1">
                              <i className="ri-hashtag text-secondary"></i>
                              <span className="fw-semibold">#</span>
                            </div>
                          </th>
                          <th className="border-0 py-3">
                            <div className="d-flex align-items-center gap-1">
                              <i className="ri-user-line text-secondary"></i>
                              <span className="fw-semibold">Employee</span>
                            </div>
                          </th>
                          <th className="border-0 py-3">
                            <div className="d-flex align-items-center gap-1">
                              <i className="ri-briefcase-line text-secondary"></i>
                              <span className="fw-semibold">Position</span>
                            </div>
                          </th>
                          <th className="border-0 py-3">
                            <div className="d-flex align-items-center gap-1">
                              <i className="ri-calendar-line text-secondary"></i>
                              <span className="fw-semibold">Join Date</span>
                            </div>
                          </th>
                          <th className="border-0 py-3 text-center">
                            <div className="d-flex align-items-center justify-content-center gap-1">
                              <i className="ri-shield-check-line text-secondary"></i>
                              <span className="fw-semibold">Status</span>
                            </div>
                          </th>
                          <th className="border-0 py-3 text-center">
                            <div className="d-flex align-items-center justify-content-center gap-1">
                              <i className="ri-settings-3-line text-secondary"></i>
                              <span className="fw-semibold">Actions</span>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {employeesdetail?.map((employee, index) => (
                          <tr
                            key={employee?._id}
                            style={{ borderBottom: "1px solid #f1f3f4" }}
                          >
                            <td className="border-0 py-3">
                              <Badge
                                className="bg-secondary-gradient"
                                style={{
                                  fontSize: "0.75rem",
                                  padding: "0.4rem 0.6rem",
                                }}
                              >
                                #{index + 1}
                              </Badge>
                            </td>
                            <td className="border-0 py-3">
                              <div className="d-flex align-items-center gap-3">
                                <img
                                  src={employee.profileUrl || emptyUserImage}
                                  alt="Profile"
                                  className="rounded-circle"
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                    objectFit: "cover",
                                  }}
                                />
                                <div>
                                  <div className="fw-semibold text-dark">
                                    {employee.name}
                                  </div>
                                  <small className="text-muted">
                                    {employee.email}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td className="border-0 py-3">
                              <Badge className="bg-secondary-gradient px-3 py-2">
                                {employee.position}
                              </Badge>
                            </td>
                            <td className="border-0 py-3">
                              <div>
                                <div
                                  className="fw-semibold text-dark"
                                  style={{ fontSize: "0.9rem" }}
                                >
                                  {moment(employee.hireDate).format(
                                    "MMM DD, YYYY"
                                  )}
                                </div>
                                <small className="text-muted">
                                  {moment(employee.hireDate).fromNow()}
                                </small>
                              </div>
                            </td>
                            <td className="border-0 py-3 text-center">
                              <Badge
                                className={`bg-${employee.status === "active"
                                    ? "success"
                                    : "danger"
                                  }-gradient px-3 py-2`}
                                style={{ fontSize: "0.75rem" }}
                              >
                                <i
                                  className={`ri-${employee.status === "active"
                                      ? "check"
                                      : "close"
                                    }-line me-1`}
                                ></i>
                                {employee.status}
                              </Badge>
                            </td>
                            <td className="border-0 py-3 text-center">
                              <Button
                                variant=""
                                size="sm"
                                className="btn btn-icon bg-secondary-gradient border-0"
                                style={{ borderRadius: "8px" }}
                                onClick={() =>
                                  navigate(`/employee/profile/${employee._id}`)
                                }
                              >
                                <i className="ri-eye-line text-white"></i>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

export default DepartmentDetailsScreen;
