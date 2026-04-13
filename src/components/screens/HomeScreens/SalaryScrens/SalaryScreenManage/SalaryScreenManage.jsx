import React from "react";
import {
  Card,
  Button,
  Table,
  Row,
  Col,
  Badge,
  InputGroup,
  Form,
} from "react-bootstrap";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Pageheader from "../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import { PuffLoader } from "react-spinners";

const formatToMillion = (value) => {
  if (!value) return "0";

  if (value >= 1000000) {
    return parseFloat((value / 1000000).toFixed(2)) + " M";
  }
  if (value >= 1000) {
    return parseFloat((value / 1000).toFixed(2)) + " K";
  }

  return value.toLocaleString();
};

const SalaryScreenManage = ({
  HandelopenModel,
  Salary,
  getloader,
  searchUsers,
  paginationSalary,
  setSearchUsers,
  handleClearFilters,
  setCurrentPage,
  currentPage,
}) => {
  const navigate = useNavigate();

  const handleEditSalary = (id) => {
    const selectedSalary = Salary?.salaryDetails?.find(
      (s) => s.userId?._id === id
    );

    navigate("/salary/create", {
      state: { salary: selectedSalary },
    });
  };

  return (
    <div>
      <Pageheader
        title="Salary Manage Screen"
        heading="Salary"
        active="Salary List"
      />
      <div className="bg-light min-vh-100 py-4">
        <div className="container">
          <Row className="mb-4 align-items-stretch">
            <Col md={3}>
              <Card className="border-0 shadow-sm border-top border-primary border-4 h-100">
                <Card.Body>
                  <p className="text-muted small mb-1">Total Employees</p>
                  <h3 className="fw-bold text-primary">
                    {Salary?.totalEmployees || 0}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="border-0 shadow-sm border-top border-primary border-4 h-100">
                <Card.Body>
                  <p className="text-muted small mb-1">Total Basic Salary</p>
                  <h3 className="fw-bold text-purple">
                    Rs. {formatToMillion(Salary?.totalBasicSalary)}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="border-0 shadow-sm border-top border-success border-4 h-100">
                <Card.Body>
                  <p className="text-muted small mb-1">Total Allowances</p>
                  <h3 className="fw-bold text-blue">
                    Rs. {formatToMillion(Salary?.totalAllowances)}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="border-0 shadow-sm border-top border-success border-4 h-100">
                <Card.Body>
                  <p className="text-muted small mb-1">Total Salary</p>
                  <h3 className="fw-bold text-success">
                    Rs. {formatToMillion(Salary?.totalSalary)}
                  </h3>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Card className="shadow-sm border-0">
            <Card.Header className="bg-white py-3 px-3 d-flex justify-content-between align-items-center flex-wrap">
              <h5 className="fw-bold mb-0">Salary List</h5>
              <div className="d-flex gap-2 flex-wrap ms-auto">
                <div>
                  <InputGroup>
                    <InputGroup.Text className="bg-gray border ">
                      <i className="ri-search-line fs-10   "></i>
                    </InputGroup.Text>
                    <Form.Control
                      onChange={(e) => setSearchUsers(e.target.value)}
                      value={searchUsers === "all" ? "" : searchUsers}
                      className="form-control form-control-sm border"
                      placeholder="Search Salary"
                      type="text"
                    />
                  </InputGroup>
                </div>
                <Button
                  onClick={handleClearFilters}
                  className=" btn-sm  "
                  disabled={!searchUsers}
                >
                  <i className="ri-close-circle-line me-2 "></i>
                  Clear Filters
                </Button>
              </div>
            </Card.Header>

            <Card.Body className="p-0">
              <Table
                key={Salary?.totalSalary}
                responsive
                bordered
                hover
                className="mb-0 text-nowrap"
              >
                <thead className="bg-light">
                  <tr>
                    <th># id</th>
                    <th>Employee</th>
                    <th>Basic Salary</th>
                    <th>Internet</th>
                    <th>Transport</th>
                    <th>Other</th>
                    <th>Total Allowances</th>
                    <th>Total Salary</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                {getloader ? (
                  <tr>
                    <td colSpan="11">
                      <div className="d-flex justify-content-center py-4">
                        <PuffLoader color="#3498db" size={60} />
                      </div>
                    </td>
                  </tr>
                ) : (
                  <tbody>
                    {Salary?.salaryDetails?.map((s, index) => (
                      <tr key={s.userId?._id}>
                        <td className="border px-4 py-3">
                          <Badge
                            className="bg-light text-black"
                            style={{
                              padding: "0.3rem 0.5rem",
                              borderRadius: "20px",
                              fontSize: "0.7rem",
                              fontWeight: "600",
                            }}
                          >
                            {index + 1}
                          </Badge>
                        </td>
                        <td>
                          <strong>{s.userId?.name}</strong>
                          <div className="text-muted small">
                            {s.userId?.email}
                          </div>
                        </td>
                        <td>
                          <Badge bg="light" text="dark">
                            Rs. {formatToMillion(s.basicSalary)}
                          </Badge>
                        </td>
                        <td>Rs. {formatToMillion(s.allowances?.internet)}</td>
                        <td>Rs. {formatToMillion(s.allowances?.transport)}</td>
                        <td>Rs. {formatToMillion(s.allowances?.other)}</td>
                        <td className="fw-bold text-success">
                          Rs. {formatToMillion(s?.allowances?.totalAllowances)}
                        </td>
                        <td className="fw-bold text-success">
                          Rs. {formatToMillion(s?.totalSalary)}
                        </td>
                        <td className="text-center">
                          <div className="d-flex justify-content-center gap-2">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleEditSalary(s?.userId?._id)}
                            >
                              <i className="ri-edit-line"></i>
                            </Button>
                            {/* <Button
                            variant="danger"
                            size="sm"
                            onClick={() => {
                              HandelopenModel(s?.userId?._id);
                            }}
                          >
                            <Trash2 size={16} />
                          </Button> */}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                )}
              </Table>
            </Card.Body>
            {paginationSalary?.totalPages > 0 && (
              <div className="d-flex justify-content-end mt-3">
                <nav
                  aria-label="Page navigation"
                  className="pagination-style-1"
                >
                  <PaginationComponent
                    buttonBgColor="bg-primary-gradient"
                    setPageNumber={setCurrentPage}
                    totalCount={paginationSalary?.totalPages}
                    pageNumber={currentPage}
                  />
                </nav>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SalaryScreenManage;
