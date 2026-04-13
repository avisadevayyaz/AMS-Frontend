import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import { Card, Col, Row, Table, Badge, Form } from "react-bootstrap";
import Smloader from "../../../../common/smloader/smloader";
import Pageheader from "../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import React from "react";


const DeductionScreen = ({
  deductions,
  loading,
  page,
  setPage,
  totalCount,
  search,
  setSearch
}) => {
  const navigate = useNavigate();

  return (
    <>
      <Pageheader
        title="Manage Salary Deductions"
        heading="Deduction"
        active="Deduction List"
      />

      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="custom-card table-responsive">

            <Card.Header className="py-3 bg-primary-gradient">
              <Card.Title className="text-white fw-bold" style={{ fontSize: "1.3rem" }}>
                <i className="ri-money-dollar-circle-line me-2 text-white"></i>
                Deductions: <strong>{deductions?.length || 0}</strong>
              </Card.Title>
            </Card.Header>

            <Card.Body>
              <div className="table-responsive">
                <Table bordered className="table text-nowrap border text-center">
                  <thead>
                    <tr>
                      <th><i className="ri-sort-asc-line me-1 text-primary"></i>#</th>
                      <th><i className="ri-user-line me-1 text-primary"></i>Name</th>
                      <th><i className="ri-mail-line me-1 text-primary"></i>Email</th>
                      <th><i className="ri-money-dollar-circle-line me-1 text-primary"></i>Amount Deducted</th>
                      <th><i className="ri-calendar-line me-1 text-primary"></i>Month/Year</th>
                      <th><i className="ri-time-line me-1 text-primary"></i>Date</th>
                      <th><i className="ri-settings-3-line me-1 text-primary"></i>Actions</th>
                    </tr>
                  </thead>

                  {loading ? (
                    <tbody>
                      <tr style={{ height: "200px" }}>
                        <td colSpan={7}>
                          <center>
                            <Smloader size={"text-primary spinner-border-md"} />
                            <p className="mt-2 text-muted">Loading deductions...</p>
                          </center>
                        </td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody>
                      {deductions?.length > 0 ? (
                        deductions.map((row, index) => (
                          <tr key={row._id}>
                            <td>
                              <Badge className="bg-primary-gradient">#{index + 1}</Badge>
                            </td>
                            <td>{row?.userId?.name || "-"}</td>
                            <td>{row?.userId?.email || "-"}</td>
                            <td>{row?.amountDeducted?.toFixed(2)}</td>
                            <td>{row?.month}/{row?.year}</td>
                            <td>{row?.createdAt?.slice(0, 10)}</td>

                            <td>
                              <button
                                className="btn btn-icon btn-sm btn-primary-gradient border-0"
                                style={{ borderRadius: "8px" }}
                                onClick={() => navigate(`/deduction/details/${row?.userId?._id}`)}
                              >
                                <i className="ri-eye-line"></i>
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="text-center py-5">
                            <i className="ri-file-info-line text-muted" style={{ fontSize: "3rem" }}></i>
                            <h5>No deduction records found</h5>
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
                    limit={10}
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

export default DeductionScreen;
