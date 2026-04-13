import React from "react";
import {
  Card,
  Table,
  Badge,
  Spinner,
  Row,
  Col,
  InputGroup,
  Form,
  Button,
} from "react-bootstrap";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import Pageheader from "../../../../pageheader/pageheader";
import emptyUserImage from "../../../../../assets/images/brand-logos/user.png";
import { useNavigate } from "react-router-dom";

const BonusPoolHistoryScreen = ({
  loader,
  data,
  currentPage,
  setCurrentPage,
  limit = 10,
  setSearchTerm,
  searchTerm,
  handleClearFilters,
  handleOpenStatusModal,
}) => {
  const totalPages = Math.ceil(
    (data?.totalRecords || 0) / limit
  );

  const navigate = useNavigate();
  return (
    <>
      <Pageheader
        title="Bonus Pool History"
        heading="Bonus Pool"
        active="Bonus Pool History"
      />

      <Row>
        <Col>
          <Card className="custom-card table-responsive">
            <Card.Header className="bg-primary-gradient py-3 flex flex-row justify-content-between items-center">
              <Card.Title
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: "white",
                }}
              >
                <i className="ri-history-line me-2"></i>
                Bonus Pool History : {data?.totalRecords}
              </Card.Title>

              <div className="d-flex gap-2 align-items-center">
                <InputGroup size="sm">
                  <InputGroup.Text className="bg-white">
                    <i className="ri-search-line text-primary fs-10"></i>
                  </InputGroup.Text>
                  <Form.Control
                    placeholder="Search users"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>

                <Button
                  onClick={handleClearFilters}
                  className="btn btn-sm border text-nowrap"
                  disabled={!searchTerm}
                >
                  <i className="ri-close-circle-line me-1"></i> Clear Filters
                </Button>
              </div>
            </Card.Header>



            <Card.Body>
              {loader ? (
                <div className="text-center py-5">
                  <Spinner animation="border" />
                  <p className="mt-2 text-muted">
                    Loading bonus pool history...
                  </p>
                </div>
              ) : data?.data?.length > 0 ? (
                <div className="table-responsive">
                  <Table bordered hover className="text-nowrap">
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
                            <i className="ri-money-dollar-circle-line text-secondary"></i>
                            5% Saving
                          </div>
                        </th>

                        <th>
                          <div className="d-flex align-items-center gap-1">
                            <i className="ri-money-dollar-circle-line text-secondary"></i>
                            10% Bonus
                          </div>
                        </th>

                        <th>
                          <div className="d-flex align-items-center gap-1">
                            <i className="ri-coins-line text-secondary"></i>
                            Total Return
                          </div>
                        </th>

                        <th>
                          <div className="d-flex align-items-center gap-1">
                            <i className="ri-coins-line text-secondary"></i>
                            Status
                          </div>
                        </th>

                        <th>
                          <div className="d-flex align-items-center gap-1">
                            <i className="ri-coins-line text-secondary"></i>
                            Actions
                          </div>
                        </th>



                      </tr>
                    </thead>

                    <tbody>
                      {data.data.map((item, index) => (
                        <tr key={item._id}>
                          <td>
                            <Badge bg="secondary">
                              #
                              {(currentPage - 1) * limit + index + 1}
                            </Badge>
                          </td>

                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={item?.user?.profileUrl || emptyUserImage}
                                alt="profile"
                                className="rounded-circle object-fit-cover shadow-sm"
                                width={40}
                                height={40}
                              />

                              <div>
                                <div className="fw-semibold">
                                  {item?.user?.name || "N/A"}
                                </div>
                                <div className="text-muted fs-11">
                                  {item?.user?.email || "N/A"}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td>
                            <i className="ri-money-dollar-circle-line text-primary me-1"></i>
                            Rs {item.totalFivePercent}
                          </td>

                          <td>
                            <i className="ri-money-dollar-circle-line text-primary me-1"></i>
                            Rs {item.totalTenPercent}
                          </td>

                          <td className="fw-bold text-success">
                            <i className="ri-coins-line me-1"></i>
                            Rs {item.totalReturnAmount}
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
                          <td>
                            <div className="d-flex justify-content-center gap-2">
                              <Button
                                className="btn btn-icon btn-sm btn-primary-gradient border-0"
                                style={{ borderRadius: "8px" }}
                                onClick={() =>
                                  navigate(`/bonus/history/details/${item.userId}/${item._id}`)
                                }
                              >
                                <i className="ri-eye-line"></i>
                              </Button>

                              <Button
                                className="btn btn-icon btn-sm bg-primary-gradient border-0"
                                style={{ borderRadius: "8px" }}
                                onClick={() => handleOpenStatusModal(item._id, "approved")}
                              >
                                <i className="ri-edit-line"></i>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-5 text-muted">
                  <i
                    className="ri-history-line"
                    style={{ fontSize: "3rem" }}
                  ></i>
                  <h6 className="mt-3">No bonus pool history found</h6>
                </div>
              )}
            </Card.Body>

            {totalPages > 0 && (
              <div className="text-end d-flex justify-content-end ">
                <nav
                  aria-label="Page navigation"
                  className="pagination-style-1 mx-4"
                >
                  <PaginationComponent
                    buttonBgColor="bg-primary-gradient"
                    totalCount={totalPages}
                    pageNumber={currentPage}
                    setPageNumber={setCurrentPage}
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

export default BonusPoolHistoryScreen;
