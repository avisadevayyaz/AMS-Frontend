import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import { Badge, Button, Card, Col, Row, Table } from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import React from "react";

const ManageDepartmentsScreen = ({
  handleOpenAddDepartmentModal,
  handleShowMessageModal,
  handleOpenUpdateModal,
  handleOpenDelModel,
  setCurrentPage,
  setUpdateMode,
  departments,
  currentPage,
  department,
  loader,
}) => {
  const navigate = useNavigate();
  const totalDepartments = departments?.totalDepartments || 0;
  const departmentList = departments?.departments || [];
  const totalPages = departments?.totalPages || 0;

  return (
    <>
      <Pageheader
        title="Manage Departments"
        heading="Departments"
        active="Department List"
      />

      <Row>
        <Col>
          <Card className="custom-card table-responsive" loading={loader}>
            <Card.Header className="py-3 justify-content-between bg-primary-gradient">
              <div>
                <Card.Title
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: "600",
                    color: "white",
                  }}
                >
                  <i className="ri-building-line me-2"></i>
                  Total Departments: <strong>{totalDepartments}</strong>
                </Card.Title>
              </div>

              <div className="d-flex gap-2 flex-wrap">
                <Button
                  variant=""
                  className="btn btn-md bg-white text-secondary border-0 shadow-sm"
                  style={{
                    borderRadius: "8px",
                    fontWeight: "600",
                    padding: "0.5rem 1.5rem",
                  }}
                  onClick={() => {
                    handleOpenAddDepartmentModal();
                    setUpdateMode(false);
                  }}
                >
                  <i className="ri-add-line me-2"></i>
                  Add Department
                </Button>
              </div>
            </Card.Header>

            <Card.Body>
              <div className="table-responsive">
                <Table bordered className="table text-nowrap border">
                  <thead>
                    <tr>
                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-hashtag text-secondary"></i>
                          ID
                        </div>
                      </th>

                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-building-line text-secondary"></i>
                          Department Name
                        </div>
                      </th>

                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-file-text-line text-secondary"></i>
                          Description
                        </div>
                      </th>

                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-user-star-line text-secondary"></i>
                          Manager
                        </div>
                      </th>

                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-calendar-line text-secondary"></i>
                          Created Date
                        </div>
                      </th>

                      <th className="user-select-none" scope="col">
                        <div className="d-flex align-items-center justify-content-center gap-1">
                          <i className="ri-shield-check-line text-secondary"></i>
                          Status
                        </div>
                      </th>

                      <th scope="col">
                        <div className="d-flex align-items-center justify-content-center gap-1">
                          <i className="ri-settings-3-line text-secondary"></i>
                          Actions
                        </div>
                      </th>
                    </tr>
                  </thead>
                  {loader ? (
                    <>
                      <tr style={{ height: "200px" }}>
                        <td colSpan={12}>
                          <center>
                            <Smloader size={"text-secondary spinner-border-md"} />
                            <p className="mt-2 text-muted">
                              Loading employees...
                            </p>
                          </center>
                        </td>
                      </tr>
                    </>
                  ) : (
                    <tbody>
                      {departmentList?.length > 0 ? (
                        departmentList?.map((dept, index) => (
                          <tr key={index}>
                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              <Badge
                                className="bg-secondary-gradient"
                                style={{
                                  padding: "0.3rem 0.5rem",
                                  borderRadius: "20px",
                                  fontSize: "0.7rem",
                                  fontWeight: "600",
                                }}
                              >
                                #{index + 1}
                              </Badge>
                            </td>

                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              <div className="d-flex align-items-center gap-2">
                                <div
                                  className="bg-secondary-gradient rounded-circle d-flex align-items-center justify-content-center"
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                  }}
                                >
                                  <i className="ri-building-line text-white"></i>
                                </div>
                                <div>
                                  <div
                                    className="fw-semibold text-dark"
                                    style={{ fontSize: "0.95rem" }}
                                  >
                                    {dept?.name}
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                              onClick={() =>
                                handleShowMessageModal(dept?.description)
                              }
                            >
                              <div className="d-flex align-items-center gap-2">
                                <i className="ri-file-text-line text-secondary"></i>
                                <span
                                  className="text-truncate text-dark"
                                  style={{
                                    fontSize: "0.9rem",
                                    maxWidth: "250px",
                                  }}
                                  title={dept?.description}
                                >
                                  {dept?.description || "N/A"}
                                </span>
                              </div>
                            </td>

                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              {dept?.manager ? (
                                <div className="d-flex align-items-center gap-2">
                                  <div
                                    className="bg-secondary-gradient rounded-circle d-flex align-items-center justify-content-center"
                                    style={{
                                      width: "35px",
                                      color: "white",
                                      height: "35px",
                                      fontWeight: "600",
                                      fontSize: "0.8rem",
                                    }}
                                  >
                                    {dept?.manager?.name
                                      ?.charAt(0)
                                      .toUpperCase()}
                                  </div>
                                  <div>
                                    <div
                                      className="fw-semibold text-dark"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {dept?.manager?.name}
                                    </div>
                                    <small
                                      className="text-muted"
                                      style={{ fontSize: "0.75rem" }}
                                    >
                                      {dept?.manager?.email}
                                    </small>
                                  </div>
                                </div>
                              ) : (
                                <Badge
                                  className="bg-secondary-gradient"
                                  style={{
                                    fontSize: "0.75rem",
                                    padding: "0.3rem 0.6rem",
                                  }}
                                >
                                  No Manager
                                </Badge>
                              )}
                            </td>

                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              <div className="d-flex align-items-center gap-2">
                                <i className="ri-calendar-line text-primary"></i>
                                <div>
                                  <div
                                    style={{
                                      fontSize: "0.9rem",
                                      fontWeight: "500",
                                    }}
                                  >
                                    {moment(dept?.createdAt).format(
                                      "MMM DD, YYYY"
                                    )}
                                  </div>
                                  <small
                                    className="text-muted"
                                    style={{ fontSize: "0.75rem" }}
                                  >
                                    {moment(dept?.createdAt).fromNow()}
                                  </small>
                                </div>
                              </div>
                            </td>

                            <td
                              className="text-center border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              <Badge
                                className={`bg-${
                                  dept?.status === "active" ? "secondary" : "danger"
                                }-gradient px-3 py-2`}
                                style={{
                                  fontSize: "0.75rem",
                                  fontWeight: "600",
                                  borderRadius: "12px",
                                }}
                              >
                                <i
                                  className={`ri-${
                                    dept?.status === "active"
                                      ? "check"
                                      : "close"
                                  }-line me-1`}
                                ></i>
                                {dept?.status === "active"
                                  ? "Active"
                                  : "Inactive"}
                              </Badge>
                            </td>

                            <td
                              className="border-0"
                              style={{ padding: "1rem 0.75rem" }}
                            >
                              <div className="d-flex gap-2 justify-content-center">
                                <Button
                                  onClick={() =>
                                    navigate(
                                      `/departments/details/${dept?._id}`
                                    )
                                  }
                                  className="btn btn-icon btn-sm btn-primary-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  title="View Department"
                                >
                                  <i className="ri-eye-line"></i>
                                </Button>
                                <Button
                                  onClick={() =>
                                    handleOpenUpdateModal(dept?._id)
                                  }
                                  className="btn btn-icon btn-sm bg-primary-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  title="Edit Department"
                                >
                                  <i className="ri-edit-line"></i>
                                </Button>
                                <Button
                                  className="btn btn-icon btn-sm btn-danger-gradient border-0"
                                  onClick={() => handleOpenDelModel(dept?._id)}
                                  style={{ borderRadius: "8px" }}
                                  title="Delete Department"
                                >
                                  <i className="ri-delete-bin-5-line"></i>
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-center border-0"
                            style={{ padding: "3rem" }}
                          >
                            <div className="text-center">
                              <i
                                className="ri-building-line text-muted"
                                style={{
                                  fontSize: "3rem",
                                  marginBottom: "1rem",
                                }}
                              ></i>
                              <h5
                                style={{
                                  marginBottom: "0.5rem",
                                  fontWeight: "600",
                                }}
                              >
                                No departments found
                              </h5>
                              <p
                                className="text-muted"
                                style={{ fontWeight: "500" }}
                              >
                                Start by adding your first department
                              </p>
                              <Button
                                variant=""
                                className="mt-3 bg-primary-gradient border-0 text-white"
                                onClick={() => navigate("/departments/add")}
                              >
                                <i className="ri-add-line me-2"></i>
                                Add Department
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  )}
                </Table>
              </div>
            </Card.Body>

            {totalPages > 0 && (
              <div className="text-end d-flex justify-content-end">
                <nav
                  aria-label="Page navigation"
                  className="pagination-style-1 mx-4"
                >
                  <PaginationComponent
                    setPageNumber={setCurrentPage}
                    totalCount={totalPages}
                    pageNumber={currentPage}
                    buttonBgColor="bg-primary-gradient"
                  />
                </nav>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ManageDepartmentsScreen;
