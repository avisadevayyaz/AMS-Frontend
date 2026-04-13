import React from "react";
import { Button, Card, Col, Row, Table, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import Pageheader from "../../../../pageheader/pageheader";
import Smloader from "../../../../common/smloader/smloader";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";

const IncrementScreen = ({
  users,
  increments,
  loading,
  openIncrementModal,
  page,
  setPage,
  totalCount,
}) => {
  const navigate = useNavigate();

  const finalData = increments?.map((inc) => {
    const user = users?.find((u) => u._id === inc.userId);
    return {
      ...inc,
      name: user?.name || "--",
      email: user?.email || "--",
    };
  });

  return (
    <>
      <Pageheader
        title="Manage Salary Increments"
        heading="Increment"
        active="Increment List"
      />

      <Row>
        <Col>
          <Card className="custom-card table-responsive">
            <Card.Header className="py-3 justify-content-between bg-primary-gradient d-flex align-items-center">
              <Card.Title className="text-white fw-bold" style={{ fontSize: "1.3rem" }}>
                <i className="ri-bar-chart-line me-2 text-white"></i>
                Salary Increments: <strong>{increments?.length || 0}</strong>
              </Card.Title>

              <Button
                className="btn btn-md bg-white text-secondary border-0 shadow-sm no-hover"
                style={{ borderRadius: "8px", fontWeight: "600" }}
                onClick={() => openIncrementModal()}
              >
                <i className="ri-add-circle-line me-2"></i>
                Add Increment
              </Button>
            </Card.Header>

            <Card.Body>
              <div className="table-responsive">
                <Table bordered className="table text-nowrap border text-center">
                  <thead>
                    <tr>
                      <th><i className="ri-sort-asc-line me-1 text-primary"></i>#</th>
                      <th><i className="ri-user-line me-1 text-primary"></i>Name</th>
                      <th><i className="ri-mail-line me-1 text-primary"></i>Email</th>
                      <th><i className="ri-money-dollar-circle-line me-1 text-primary"></i>Basic Salary</th>
                      <th><i className="ri-arrow-left-line me-1 text-primary"></i>Old Salary</th>
                      <th><i className="ri-arrow-right-line me-1 text-primary"></i>New Salary</th>
                      <th><i className="ri-increase-line me-1 text-primary"></i>Increment Amount</th>
                      <th><i className="ri-percent-line me-1 text-primary"></i>Percentage</th>
                      <th><i className="ri-calendar-line me-1 text-primary"></i>Effective month/year</th>
                      <th><i className="ri-settings-3-line me-1 text-primary"></i>Actions</th>
                    </tr>
                  </thead>

                  {loading ? (
                    <tbody>
                      <tr style={{ height: "200px" }}>
                        <td colSpan={10}>
                          <center>
                            <Smloader size={"text-secondary spinner-border-md"} />
                            <p className="mt-2 text-muted">Loading increments...</p>
                          </center>
                        </td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody>
                      {finalData?.length > 0 ? (
                        finalData.map((row, index) => (
                          <tr key={row.salaryId || index}>
                            <td>
                              <Badge className="bg-secondary-gradient">#{index + 1}</Badge>
                            </td>
                            <td>{row.name}</td>
                            <td>{row.email}</td>
                            <td>{row.basicSalary?.toFixed(2) || "-"}</td>
                            <td>{row.latestIncrement?.oldSalaryWithAllowances?.toFixed(2) || "-"}</td>
                            <td>{row.latestIncrement?.newSalaryWithAllowances?.toFixed(2) || row.latestIncrement?.newTotalSalary?.toFixed(2) || "-"}</td>
                            <td>{row.latestIncrement?.amount?.toFixed(2) || "-"}</td>
                            <td>{row.latestIncrement?.percentage || "-"}</td>
                            <td>{row.latestIncrement ? `${row.latestIncrement.effectiveMonth}-${row.latestIncrement.effectiveYear}` : "-"}</td>
                            <td>
                              <div className="d-flex justify-content-center gap-2">
                                <Button
                                  className="btn btn-icon btn-sm btn-primary-gradient border-0"
                                  style={{ borderRadius: "8px" }}
                                  onClick={() => navigate(`/increments/details/${row.salaryId}`)}
                                >
                                  <i className="ri-eye-line"></i>
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={10} className="text-center py-5">
                            <i className="ri-file-info-line text-muted" style={{ fontSize: "3rem" }}></i>
                            <h5>No increment records found</h5>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  )}
                </Table>
              </div>
            </Card.Body>

            {totalCount > 0 && (
              <div className="text-end d-flex justify-content-end mb-3">
                <nav aria-label="Page navigation" className="pagination-style-1 mx-4">
                  <PaginationComponent
                    pageNumber={page}
                    setPageNumber={(num) => setPage(num)}
                    totalCount={totalCount}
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

export default IncrementScreen;
