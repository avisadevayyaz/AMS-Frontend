import React from "react";
import { Button, Card, Col, Row, Table, Badge, Spinner } from "react-bootstrap";
import moment from "moment";
import Pageheader from "../../../pageheader/pageheader";
import PaginationComponent from "../../../common/PaginationComponent/PaginationComponent";
import Smloader from "../../../common/smloader/smloader";
import { useNavigate } from "react-router-dom";

const ManagePayrollScreen = ({
  payrollList,
  listLoader,
  page,
  setPage,
  onUpdate,
  onDelete,
  setShowAddPayrollModal,

}) => {
  const totalPages = payrollList?.pagination?.totalPages || 0;
  const navigate = useNavigate();
  return (
    <>
      <Pageheader
        title="Manage Payroll"
        heading="Payroll"
        active="Payroll List"
      />

      <Row>
        <Col>
          <Card className="custom-card table-responsive">
            <Card.Header className="py-3 justify-content-between bg-primary-gradient d-flex align-items-center">
              <Card.Title
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: "white",
                }}
              >
                <i className="ri-money-dollar-circle-line me-2"></i>
                Payroll Records:{" "}
                <strong>{payrollList?.data?.length || 0}</strong>
              </Card.Title>

              <Button
                className="btn btn-md bg-white text-secondary border-0 shadow-sm no-hover"
                style={{
                  borderRadius: "8px",
                  fontWeight: "600",
                  padding: "0.5rem 1.5rem",
                }}
                onClick={() => setShowAddPayrollModal(true)}
              >
                <i className="ri-add-circle-line me-2"></i>
                Generate Payroll
              </Button>

            </Card.Header>

            <Card.Body>
              <div className="table-responsive">
                <Table bordered className="table text-nowrap border">
                  <thead>
                    <tr>
                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-hashtag text-secondary"></i>
                          ID
                        </div>
                      </th>

                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-user-line text-secondary"></i>
                          User
                        </div>
                      </th>

                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-calendar-2-line text-secondary"></i>
                          Month / Year
                        </div>
                      </th>




                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-wallet-3-line text-secondary"></i>
                          Net Salary
                        </div>
                      </th>

                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-money-dollar-circle-line text-secondary"></i>
                          Total Deduction
                        </div>
                      </th>

                      <th>
                        <div className="d-flex align-items-center gap-1">
                          <i className="ri-wallet-3-line text-secondary"></i>
                          Gross Salary
                        </div>
                      </th>


                      <th className="text-center">
                        <div className="d-flex justify-content-center align-items-center gap-1">
                          <i className="ri-shield-check-line text-secondary"></i>
                          Admin Approval Status
                        </div>
                      </th>
                      <th className="text-center">
                        <div className="d-flex justify-content-center align-items-center gap-1">
                          <i className="ri-shield-check-line text-secondary"></i>
                          Hr Approval Status
                        </div>
                      </th>
                      <th className="text-center">
                        <div className="d-flex justify-content-center align-items-center gap-1">
                          <i className="ri-shield-check-line text-secondary"></i>
                          Final Status
                        </div>
                      </th>


                      <th className="text-center">
                        <div className="d-flex justify-content-center align-items-center gap-1">
                          <i className="ri-settings-3-line text-secondary"></i>
                          Actions
                        </div>
                      </th>
                    </tr>
                  </thead>

                  {listLoader ? (
                    <tbody>
                      <tr style={{ height: "200px" }}>
                        <td colSpan={8}>
                          <center>
                            <Smloader size={"text-secondary spinner-border-md"} />
                            <p className="mt-2 text-muted">Loading payroll...</p>
                          </center>
                        </td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody>
                      {payrollList?.data?.length > 0 ? (
                        payrollList.data.map((item, index) => (
                          <tr key={item._id}>
                            <td>
                              <Badge
                                className="bg-secondary-gradient"
                                style={{
                                  padding: "0.35rem 0.55rem",
                                  fontSize: "0.75rem",
                                  borderRadius: "20px",
                                  fontWeight: "600",
                                }}
                              >
                                #{index + 1}
                              </Badge>
                            </td>

                            <td>
                              <div className="d-flex flex-column">
                                <span>{item?.userId?.name}</span>
                                <span>{item?.userId?.email}</span>
                              </div>
                            </td>


                            <td>
                              {new Date(item.year, item.month - 1).toLocaleString("en-US", { month: "short" })} / {item.year}
                            </td>

                            <td>{item.netSalary?.toFixed(2)}</td>
                            <td>{item.deductions?.total}</td>
                            <td>{item.grossSalary?.toFixed(2)}</td>
                            <td className="text-center">
                              <Badge
                                className={`bg-${item.adminApprovalStatus === "pending"
                                  ? "warning"
                                  : item.adminApprovalStatus === "rejected"
                                    ? "danger"
                                    : "success"
                                  }-gradient px-3 py-2`}
                                style={{
                                  fontSize: "0.75rem",
                                  borderRadius: "12px",
                                }}
                              >
                                {item.adminApprovalStatus}
                              </Badge>
                            </td>
                            <td className="text-center">
                              <Badge
                                className={`bg-${item.hrApprovalStatus === "pending"
                                  ? "warning"
                                  : item.hrApprovalStatus === "rejected"
                                    ? "danger"
                                    : "success"
                                  }-gradient px-3 py-2`}
                                style={{
                                  fontSize: "0.75rem",
                                  borderRadius: "12px",
                                }}
                              >
                                {item.hrApprovalStatus}
                              </Badge>
                            </td>
                            <td className="text-center">
                              <Badge
                                className={`bg-${item.status === "pending"
                                  ? "warning"
                                  : item.status === "rejected"
                                    ? "danger"
                                    : "success"
                                  }-gradient px-3 py-2`}
                                style={{
                                  fontSize: "0.75rem",
                                  borderRadius: "12px",
                                }}
                              >
                                {item.status}
                              </Badge>
                            </td>

                            <td className="text-center">
                              <div className="d-flex justify-content-center gap-2">
                                <Button
                                  className="btn btn-icon btn-sm btn-primary-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  onClick={() => navigate(`/payroll/details/${item._id}`)}
                                >
                                  <i className="ri-eye-line"></i>
                                </Button>

                                <Button
                                  className="btn btn-icon btn-sm bg-primary-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  onClick={() => onUpdate(item._id, "approved")}
                                >
                                  <i className="ri-edit-line"></i>
                                </Button>


                                <Button
                                  className="btn btn-icon btn-sm btn-danger-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  onClick={() => onDelete(item._id)}
                                >
                                  <i className="ri-delete-bin-5-line"></i>
                                </Button>

                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="text-center py-5">
                            <i
                              className="ri-file-info-line text-muted"
                              style={{ fontSize: "3rem" }}
                            ></i>
                            <h5>No payroll records found</h5>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  )}
                </Table>
              </div>
            </Card.Body>

            {totalPages > 0 && (
              <div className="text-end d-flex justify-content-end mb-3">
                <nav aria-label="Page navigation" className="pagination-style-1 mx-4">
                  <PaginationComponent
                    pageNumber={page}
                    setPageNumber={setPage}
                    totalCount={totalPages}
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

export default ManagePayrollScreen;
