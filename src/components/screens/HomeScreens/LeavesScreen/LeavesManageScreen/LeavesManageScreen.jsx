import LeaveReasonShowModel from "../../../../Model/Leaves/LeavespicModel/LeaveReasonShowModel";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import LeavePicShowModel from "../../../../Model/Leaves/LeavespicModel/LeavePicShowModel";
import Pageheader from "../../../../pageheader/pageheader";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import React, { useState } from "react";
import moment from "moment";
import {
  Table,
  Button,
  Badge,
  Card,
  InputGroup,
  Form,
  Dropdown,
  Spinner,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";


const LeavesManageScreen = ({
  handleOpenStatusFilterModal,
  handleOpenLeaveTypeFilterModal,
  setSelectedMonthYear,
  handleClearFilters,
  selectedMonthYear,
  handelopenrequest,
  handleDeleteClick,
  setCurrentPage,
  setSearchUsers,
  currentPage,
  searchUsers,
  hasFilters,
  Leavesdata,
  filter,
  loader,
  dateRange,
  setDateRange,
  setFilter,
}) => {
  const Leave = Leavesdata?.leaves;
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [fromDate, toDate] = dateRange;

  const getBadgeVariant = (status) => {
    switch (status) {
      case "Approved":
        return "success";
      case "Rejected":
        return "danger";
      case "Pending":
        return "warning";
      default:
        return "secondary";
    }
  };
const navigate = useNavigate();

  return (
    <div className="w-100">
      <Pageheader
        title="Leave Requests Management"
        heading="Management"
        active=" Leave Management"
      />

      <p className="mb-4">View and manage all employee leave requests</p>

      <Card className="custom-card table-responsive">
        <Card.Header className="py-3 px-3 d-flex justify-content-between align-items-center  flex-wrap">
          <div>
            <Card.Title
              className=""
              style={{
                fontSize: "1.3rem",
                fontWeight: "600",
                color: "black",
              }}
            >
              Leaves : {Leavesdata?.totalCount}
            </Card.Title>
          </div>

          <div className="d-flex gap-2 flex-wrap ms-auto">
            <div>
              <InputGroup>
                <InputGroup.Text
                  className="bg-gray border  "
                  style={{ height: "37px" }}
                >
                  <i className="ri-search-line fs-10   "></i>
                </InputGroup.Text>
                <Form.Control
                  onChange={(e) => setSearchUsers(e.target.value)}
                  value={searchUsers === "all" ? "" : searchUsers}
                  className="form-control form-control-sm border"
                  placeholder="Search   "
                  type="text"
                />
              </InputGroup>
            </div>
            <div>
              <Form.Control
                type="month"
                name="selectedMonthYear"
                value={
                  selectedMonthYear
                    ? moment(selectedMonthYear).format("YYYY-MM")
                    : ""
                }
                onChange={(e) => {
                  const date = e.target.value
                    ? new Date(e.target.value + "-01")
                    : new Date();
                  setSelectedMonthYear(date);
                }}
                min="2025-11"
                placeholder="Select Month and Year"
                className="form-control shadow-sm border py-0"
                style={{
                  cursor: "pointer",
                  borderRadius: "8px",
                  height: "37px",
                }}
              />
            </div>
            <div>
              <DatePicker
                selectsRange
                startDate={fromDate}
                endDate={toDate}
                onChange={(update) => {
                  setDateRange(update);

                  setFilter({
                    ...filter,
                    fromDate: update[0],
                    toDate: update[1],
                  });
                }}
                placeholderText="From date → To date"
                className="form-control shadow-sm border"
                dateFormat="dd-MM-yyyy"
                isClearable
                minDate={new Date("2025-11-01")}
                style={{ height: "37px" }}
              />

              {fromDate && toDate && (
                <small className="text-muted d-block mt-1">
                  {moment(fromDate).format("DD MMM YYYY")} →{" "}
                  {moment(toDate).format("DD MMM YYYY")}
                </small>
              )}
            </div>


            <Dropdown>
              <Dropdown.Toggle
                className="btn btn-md shadow-sm border  "
                style={{
                  background:
                    "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",

                  borderRadius: "8px",
                }}
              >
                <i className="ri-filter-3-line me-2 py-1"></i>
                Filter Status
              </Dropdown.Toggle>
              <Dropdown.Menu as="ul">
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, status: "all" })}
                  style={{ cursor: "pointer" }}
                >
                  All
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, status: "pending" })}
                  style={{ cursor: "pointer" }}
                >
                  Pending
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, status: "approved" })}
                  style={{ cursor: "pointer" }}
                >
                  Approved
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, status: "rejected" })}
                  style={{ cursor: "pointer" }}
                >
                  Rejected
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Dropdown className="">
              <Dropdown.Toggle
                className="btn shadow-sm border d-flex align-items-center"
                style={{
                  height: "37px",

                  background:
                    "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                  borderRadius: "8px",
                }}
              >
                <i className="ri-filter-3-line me-2"></i>
                Leave Type
              </Dropdown.Toggle>
              <Dropdown.Menu as="ul">
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, leaveType: "all" })}
                  style={{ cursor: "pointer" }}
                >
                  All
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, leaveType: "sick" })}
                  style={{ cursor: "pointer" }}
                >
                  Sick
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, leaveType: "casual" })}
                  style={{ cursor: "pointer" }}
                >
                  Casual
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, leaveType: "annual" })}
                  style={{ cursor: "pointer" }}
                >
                  Annual
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() =>
                    setFilter({ ...filter, leaveType: "maternity" })
                  }
                  style={{ cursor: "pointer" }}
                >
                  Maternity
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() =>
                    setFilter({ ...filter, leaveType: "paternity" })
                  }
                  style={{ cursor: "pointer" }}
                >
                  Paternity
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() =>
                    setFilter({ ...filter, leaveType: "bereavement" })
                  }
                  style={{ cursor: "pointer" }}
                >
                  Bereavement
                </Dropdown.Item>
                <Dropdown.Item
                  onClick={() => setFilter({ ...filter, leaveType: "other" })}
                  style={{ cursor: "pointer" }}
                >
                  Other
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Button
              onClick={handleClearFilters}
              className="btn shadow-sm border"
              style={{
                background:
                  "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                borderRadius: "8px",
                width: "150px",
                height: "37px",
                padding: "0 12px",
              }}
              disabled={!hasFilters}
            >
              <i className="ri-close-circle-line me-2"></i>
              Clear
            </Button>
          </div>
        </Card.Header>
        <div className="table-responsive">
          <Table striped bordered hover>
            <thead>
              <tr>
                <th className="user-select-none border" scope="col">
                  <div className=" d-flex align-items-center gap-1 text-muted">
                    <i className="ri-hashtag text-info"></i>
                    ID
                  </div>
                </th>
                <th className="text-nowrap">Employee</th>
                <th className="text-nowrap">Leave Type</th>
                <th className="text-nowrap">Days</th>
                <th className="text-nowrap">Start Date</th>
                <th className="text-nowrap">End Date</th>
                <th className="text-nowrap">Submitted</th>
                <th className="text-nowrap">Status</th>
                <th className="text-nowrap">Reason</th>
                <th className="text-nowrap">Attachment</th>
                <th className="text-nowrap">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loader ? (
                <tr>
                  <td colSpan={11} className="text-center py-4">
                    <Spinner animation="grow" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </Spinner>
                  </td>
                </tr>
              ) : !Leave || Leave.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-5">
                    <div className="d-flex flex-column align-items-center gap-3">
                      <i
                        className="ri-file-list-3-line text-muted"
                        style={{ fontSize: "3rem" }}
                      ></i>
                      <h5 className="text-muted mb-0">No Data Found</h5>
                      <p className="text-muted small mb-0">
                        {hasFilters
                          ? "No leave requests match your current filters"
                          : "No leave requests available"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                Leave?.map((req, index) => (
                  <tr key={`${req.id}-${index}`}>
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
                        {req?.attendanceId || 0}
                      </Badge>
                    </td>
                    <td className="text-nowrap d-flex align-items-center gap-2">
                      {req?.profileUrl ? (
                        <img
                          src={req?.profileUrl}
                          alt="profile"
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <i
                          className="ri-user-3-line"
                          style={{
                            fontSize: "32px",
                            color: "#6c757d",
                          }}
                        ></i>
                      )}

                      <div>
                        <strong>{req?.name}</strong>
                        <br />
                        <small className="text-primary">{req.email}</small>
                      </div>
                    </td>

                    <td className="text-nowrap">{req?.leaveType}</td>
                    <td className="text-nowrap">
                      {moment(req.toDate).utc(true).diff(
                        moment(req.fromDate).utc(true),
                        "days"
                      ) + 1}
                      {req.isHalfDay && (
                        <small className="text-muted">
                          ({req.halfDayType})
                        </small>
                      )}
                    </td>

                    <td className="text-nowrap">
                      {moment(req.fromDate).utc(true).format("DD-MM-YYYY")}
                    </td>

                    <td className="text-nowrap">
                      {moment(req.toDate).utc(true).format("DD-MM-YYYY")}
                    </td>

                    <td className="text-nowrap">
                      {moment(req.createdAt).utc(true).format("DD-MM-YYYY")}
                    </td>


                    <td className="text-nowrap">
                      <Badge bg={getBadgeVariant(req?.status)}>
                        {req?.status}
                      </Badge>
                    </td>
                    <td
                      className="text-truncate"
                      style={{ cursor: "pointer", maxWidth: "100px" }}
                      onClick={() => {
                        setSelectedReason(req.reason);
                        setShowReasonModal(true);
                      }}
                    >
                      {req.reason}
                    </td>
                    <td>
                      {req?.attachments ? (
                        <img
                          className="border-0"
                          src={req.attachments}
                          width={40}
                          height={40}
                          alt="Attachment"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            setPreviewImage(req.attachments);
                            setShowPreview(true);
                          }}
                        />
                      ) : (
                        <span className="text-muted">No Attachment</span>
                      )}
                    </td>

                    <td className="text-nowrap">
                       <Button
                        size="sm"
                        variant="primary"
                        className="me-2"
                        onClick={() => navigate(`/employee/profile/${req.userId}`)}
                      >
                        <i className="ri-eye-line"></i>
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        className="me-2"
                        onClick={() => handelopenrequest(req)}
                      >
                        <i className="ri-edit-line"></i>
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleDeleteClick(req)}
                      >
                        <i className="ri-delete-bin-5-line"></i>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <LeavePicShowModel
          show={showPreview}
          onHide={() => setShowPreview(false)}
          image={previewImage}
        />
        <LeaveReasonShowModel
          show={showReasonModal}
          onHide={() => setShowReasonModal(false)}
          reason={selectedReason}
        />
      </Card>
      {Leavesdata?.totalPages > 0 && (
        <div className="text-end d-flex justify-content-end ">
          <nav aria-label="Page navigation" className="pagination-style-1 mx-4">
            <PaginationComponent
              buttonBgColor="bg-primary-gradient"
              setPageNumber={setCurrentPage}
              totalCount={Leavesdata?.totalPages}
              pageNumber={currentPage}
            />
          </nav>
        </div>
      )}
    </div>
  );
};

export default LeavesManageScreen;
