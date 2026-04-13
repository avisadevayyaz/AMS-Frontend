import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import FilterBanModal from "../../../../Model/BanModel/FilterBanModel";
import Pageheader from "../../../../pageheader/pageheader";
import { useNavigate } from "react-router-dom";
import { PuffLoader } from "react-spinners";
import DatePicker from "react-datepicker";
import moment from "moment";
import React from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Dropdown,
  Form,
  InputGroup,
  ProgressBar,
  Row,
} from "react-bootstrap";
const HolidaysManageScreen = ({
  filter,
  loader,
  userRole,
  showModel,
  setFilter,
  hasFilters,
  searchUsers,
  holidaydata,
  currentPage,
  setCurrentPage,
  setSearchUsers,
  handleShowModel,
  HandelopenModel,
  handleCloseModel,
  selectedMonth,
  handleClearFilters,
  selectedYear,
  setSelectedMonth,
  setSelectedYear,
}) => {
  const navigate = useNavigate();
  const holidaysmangedata = holidaydata?.data;
  const holidaySummary = holidaydata?.summary;
  const holidayupcomingHoliday = holidaydata?.summary?.upcomingHoliday;

  const handleEditHoliday = (id) => {
    const holiday = holidaydata?.data?.find((h) => h._id === id);
    navigate("/holidays/add", {
      state: { holiday },
    });
  };

  const months = [
    { label: "January", value: 0 },
    { label: "February", value: 1 },
    { label: "March", value: 2 },
    { label: "April", value: 3 },
    { label: "May", value: 4 },
    { label: "June", value: 5 },
    { label: "July", value: 6 },
    { label: "August", value: 7 },
    { label: "September", value: 8 },
    { label: "October", value: 9 },
    { label: "November", value: 10 },
    { label: "December", value: 11 },
  ];

  const currentYear = new Date().getFullYear();

  const years = Array.from(
    { length: currentYear - 2025 + 1 },
    (_, i) => 2025 + i
  );

  return (
    <>
      <Pageheader
        title="Holidays Manage Screen"
        heading="Holidays"
        active="Holidays List"
      />

      <Card
        className="border-0"
        style={{
          borderRadius: "15px",
          overflow: "hidden",
          transition: "transform 0.2s",
        }}
      >
        <div style={{ padding: "20px" }}>
          <h2 className="fw-bold" style={{ fontSize: 28 }}>
            Upcoming Holiday
          </h2>
          <p className="text-muted mb-4">
            Stay updated with your next holiday and plan your schedule
            accordingly.
          </p>
        </div>

        <Row className="g-3 px-2">
          <Col md={6}>
            <Card
              className="border-0 shadow-sm"
              style={{ borderRadius: "12px", overflow: "hidden" }}
            >
              <Card.Body className="">
                <h4 className="fw-bold mb-1 fs-5">
                  {holidayupcomingHoliday?.name}
                </h4>
                <p className="text-muted mt-3 " style={{ fontSize: "0.95rem" }}>
                  {holidayupcomingHoliday?.description}
                </p>
                <small className="text-black-50">
                  <Badge
                    bg="light"
                    text="dark"
                    className="px-3 py-2 rounded d-inline-block fw-semibold"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {holidayupcomingHoliday?.type?.toUpperCase()}
                  </Badge>
                </small>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              className=" border-0 shadow-sm"
              style={{
                borderRadius: "15px",
                overflow: "hidden",
                transition: "transform 0.2s",
              }}
            >
              <Card.Body>
                <h4 className="fw-semibold mb-2 fs-5">Holiday Dates</h4>
                <div className="d-flex flex-wrap gap-2">
                  {holidayupcomingHoliday?.dates?.map((d, i) => (
                    <Badge
                      key={i}
                      bg="light"
                      text="dark"
                      className="px-3 py-1 rounded-pill shadow-sm"
                    >
                      {moment(d).format("MMM DD, YYYY")}
                    </Badge>
                  ))}
                </div>

                <div
                  className="mt-4 px-3 py-2 rounded d-inline-block fw-semibold"
                  style={{
                    backgroundColor:
                      holidayupcomingHoliday?.status === "active"
                        ? "#D1FAE5"
                        : "#E5E7EB",
                    color:
                      holidayupcomingHoliday?.status === "active"
                        ? "#065F46"
                        : "#374151",
                    fontSize: "0.9rem",
                  }}
                >
                  {holidayupcomingHoliday?.status?.toUpperCase()}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card>

      <Card>
        <div className="p-3">
          <h2 className="fw-bold" style={{ fontSize: 28 }}>
            Holiday Summary
          </h2>
          <p className="text-muted mb-3">
            Overview of your organization's holidays and time-off
          </p>

          <Row className="mb-">
            <Col md={6} className="mb-">
              <Card className="shadow-sm" style={{ borderRadius: "12px" }}>
                <Card.Body>
                  <h5 className="fw-semibold mb-4">Status Breakdown</h5>
                  {Object.entries(holidaySummary?.statusCounts || {}).map(
                    ([status, count], i) => (
                      <div key={i} className="mb-4">
                        <div className="d-flex justify-content-between align-items-center mb-2 pb-2">
                          <div
                            className="d-flex align-items-center"
                            style={{ gap: 8 }}
                          >
                            <div
                              style={{
                                width: 10,
                                height: 10,
                                borderRadius: "50%",
                                backgroundColor:
                                  status === "active"
                                    ? "#10b981"
                                    : status === "inactive"
                                      ? "#94a3b8"
                                      : "#3b82f6",
                              }}
                            />
                            <span style={{ textTransform: "capitalize" }}>
                              {status}
                            </span>
                          </div>

                          <span
                            className={
                              status === "active"
                                ? "text-success"
                                : status === "inactive"
                                  ? "text-secondary"
                                  : "text-primary"
                            }
                          >
                            {count}
                          </span>
                        </div>

                        <ProgressBar
                          now={
                            ((count || 0) /
                              (holidaySummary?.totalHolidays || 1)) *
                            100
                          }
                          variant={
                            status === "active"
                              ? "success"
                              : status === "inactive"
                                ? "secondary"
                                : "primary"
                          }
                          style={{ height: "8px", borderRadius: "4px" }}
                        />
                      </div>
                    )
                  )}
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-3">
              <Card className="shadow-sm" style={{ borderRadius: "12px" }}>
                <Card.Body>
                  <h5 className="fw-semibold mb-4">Holiday Types</h5>
                  {Object.entries(holidaySummary?.typeCounts ?? {}).map(
                    ([type, count], i) => {
                      const colors = [
                        "#3b82f6",
                        "#f97316",
                        "#8b5cf6",
                        "#ec4899",
                      ];
                      return (
                        <div
                          key={i}
                          className="d-flex justify-content-between align-items-center mb-1"
                        >
                          <div
                            className="d-flex align-items-center"
                            style={{
                              gap: 8,
                              flexGrow: 1,
                              alignItems: "center",
                            }}
                          >
                            <div
                              style={{
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                backgroundColor: colors[i],
                              }}
                            />

                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                flexGrow: 1,
                              }}
                            >
                              <span style={{ textTransform: "capitalize" }}>
                                {type}
                              </span>
                              <div
                                style={{
                                  height: 1,
                                  width: "95%",
                                  backgroundColor: "#ccc",
                                }}
                              />
                            </div>
                          </div>

                          <span
                            className="bg-info text-white d-inline-flex align-items-center justify-content-center"
                            style={{
                              width: "30px",
                              height: "30px",
                              borderRadius: "50%",
                              fontSize: "14px",
                            }}
                          >
                            {count}
                          </span>
                        </div>
                      );
                    }
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mb-0">
            <Col md={6} className="mb-">
              <Card className="shadow-sm" style={{ borderRadius: "12px" }}>
                <Card.Body>
                  <small className="text-muted">Earliest Holiday</small>
                  <h3 className="fw-bold mt-2">
                    {holidaySummary?.earliestHoliday
                      ? moment(holidaySummary.earliestHoliday).format(
                        "MMMM Do, YYYY"
                      )
                      : "—"}
                  </h3>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-">
              <Card className="shadow-sm" style={{ borderRadius: "12px" }}>
                <Card.Body>
                  <small className="text-muted">Latest Holiday</small>
                  <h3 className="fw-bold mt-2">
                    {holidaySummary?.latestHoliday
                      ? moment(holidaySummary?.latestHoliday).format(
                        "MMMM Do, YYYY"
                      )
                      : "—"}
                  </h3>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </Card>

      <Row>
        <Col className=" overflow-hidden">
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
                  <i className="bi bi-calendar fs-5 text-primary me-2"></i>
                  Holidays : {holidaysmangedata?.length}
                </Card.Title>
              </div>

              {userRole === "admin" && (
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
                        placeholder="Search Holidays"
                        type="text"
                      />
                    </InputGroup>
                  </div>
                  <div>
                    <div className="d-flex gap-2">
                      <Form.Select
                        size="sm"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        style={{ borderRadius: "8px", minWidth: "130px", cursor: "pointer" }}
                      >
                        <option value="">Month</option>
                        {months.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </Form.Select>

                      <Form.Select
                        size="sm"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        style={{ borderRadius: "8px", minWidth: "110px", cursor: "pointer" }}
                      >
                        <option value="">Year</option>
                        {years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </Form.Select>
                    </div>


                  </div>
                  <Dropdown>
                    <Dropdown.Toggle
                      className="btn btn-md shadow-sm border"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",

                        borderRadius: "8px",
                      }}
                    >
                      <i className="ri-filter-3-line me-2"></i>
                      Filter Status
                    </Dropdown.Toggle>
                    <Dropdown.Menu as="ul">
                      <Dropdown.Item
                        onClick={() => handleShowModel()}
                        className="d-flex justify-content-between text-muted"
                        style={{ cursor: "pointer" }}
                        value="true"
                        href="#"
                        as="li"
                      >
                        <div>Status</div>
                        <div>{filter}</div>
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>

                  <Button
                    onClick={handleClearFilters}
                    className=" btn-sm  "
                    style={{
                      background: hasFilters
                        ? "linear-gradient(135deg, #ef4444, #dc2626)"
                        : "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                      borderRadius: "8px",
                    }}
                    disabled={!hasFilters}

                  >
                    <i className="ri-close-circle-line me-2 "></i>
                    Clear Filters
                  </Button>
                </div>
              )}
            </Card.Header>

            <div className="table-responsive">
              <table className="table table-bordered text-nowrap">
                <thead>
                  <tr>
                    <th className="user-select-none border" scope="col">
                      <div className=" d-flex align-items-center gap-1 text-muted">
                        <i className="ri-hashtag text-info"></i>
                        ID
                      </div>
                    </th>

                    <th className="user-select-none border" scope="col">
                      <div className="d-flex align-items-center gap-1 text-muted">
                        <i className="ri-calendar-event-line text-info"></i>
                        Holiday
                      </div>
                    </th>

                    <th className="user-select-none border" scope="col">
                      <div className="d-flex align-items-center gap-1 text-muted">
                        <i className="ri-calendar-line text-info"></i>
                        Month
                      </div>
                    </th>

                    <th className="user-select-none border" scope="col">
                      <div className="d-flex align-items-center gap-1 text-muted">
                        <i className="ri-time-line text-info"></i>
                        Day
                      </div>
                    </th>

                    <th className="user-select-none border" scope="col">
                      <div className="d-flex align-items-center gap-1 text-muted">
                        <i className="ri-time-line text-info"></i>
                        Start Date
                      </div>
                    </th>

                    <th className="user-select-none border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-time-line text-info"></i>
                        End Date
                      </div>
                    </th>

                    <th className="border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-shield-check-line text-info"></i>
                        Type
                      </div>
                    </th>

                    <th className="border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-file-text-line text-info"></i>
                        Notes
                      </div>
                    </th>

                    <th className="border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-file-text-line text-info"></i>
                        Status
                      </div>
                    </th>

                    <th className="border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-star-line text-info"></i>
                        Days Off
                      </div>
                    </th>

                    <th className="border" scope="col">
                      <div className="d-flex align-items-center justify-content-center gap-1 text-muted">
                        <i className="ri-star-line text-info"></i>
                        Action
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {loader ? (
                    <tr>
                      <td colSpan="11">
                        <div className="d-flex justify-content-center py-4">
                          <PuffLoader color="#3498db" size={60} />
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <>
                      {holidaysmangedata
                        ?.filter((h) => {
                          const roleCheck =
                            userRole === "admin" ||
                            (userRole === "employee" &&
                              h.status?.toLowerCase() === "active");

                          const holidayDate = moment(h.dates[0]);

                          const matchMonth =
                            selectedMonth === "" ||
                            holidayDate.month() === Number(selectedMonth);

                          const matchYear =
                            selectedYear === "" ||
                            holidayDate.year() === Number(selectedYear);

                          return roleCheck && matchMonth && matchYear;
                        })
                        ?.map((h, index) => (

                          <tr key={h.id} className="border">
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

                            <td className="border px-4 py-3 text-muted">
                              {h.name}
                            </td>

                            <td className="border px-4 py-3 text-muted">
                              {moment(h.dates[0]).format("MMMM")}
                            </td>

                            <td className="border px-4 py-3 text-muted">
                              {moment(h.dates[0]).format("dddd")}
                            </td>

                            <td className="border px-4 py-3 text-muted">
                              {moment(h.dates[0]).format("MMM DD, YYYY")}
                            </td>

                            <td className="border px-4 py-3 text-muted">
                              {moment(h.dates[h.dates.length - 1]).format(
                                "MMM DD, YYYY"
                              )}
                            </td>

                            <td className="border px-4 py-3 text-muted">
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium">
                                {h.type}
                              </span>
                            </td>
                            <td className="border px-4 py-3 text-muted">
                              {h.description}
                            </td>

                            <td className="border px-4 py-3">
                              <span
                                className={`badge d-inline-flex align-items-center justify-content-center ${h.status?.toLowerCase() === "active"
                                  ? "bg-success"
                                  : h.status?.toLowerCase() === "inactive"
                                    ? "bg-danger"
                                    : "bg-warning text-dark"
                                  }`}
                                style={{
                                  fontSize: "12px",
                                  width: "90px",
                                  height: "28px",
                                  borderRadius: "20px",
                                }}
                              >
                                {h.status}
                              </span>
                            </td>

                            <td className="border px-4 py-3">
                              <Badge
                                className="bg-light text-black"
                                style={{
                                  backgroundColor: "#3498db",
                                  padding: "0.3rem 0.5rem",
                                  borderRadius: "20px",
                                  fontSize: "0.7rem",
                                  fontWeight: "600",
                                }}
                              >
                                {h.totalDates}
                              </Badge>
                            </td>

                            <td>
                              <Button
                                style={{
                                  background:
                                    "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                                  border: "none",
                                }}
                                aria-label="anchor"
                                className="btn btn-icon btn-sm"
                                onClick={() =>
                                  navigate(`/holiday/profile/${h?._id}`)
                                }
                              >
                                <i
                                  className="ri-eye-line"
                                  style={{ color: "" }}
                                ></i>
                              </Button>

                              {userRole === "admin" && (
                                <>
                                  <Button
                                    onClick={() => handleEditHoliday(h?._id)}
                                    className="btn btn-icon btn-sm ms-1 border-0"
                                    style={{
                                      background:
                                        "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                                      border: "none",
                                    }}
                                    title="Edit Department"
                                  >
                                    <i className="ri-edit-line"></i>
                                  </Button>

                                  <Button
                                    style={{
                                      background:
                                        "linear-gradient(135deg, #ef4444, #dc2626)",
                                      border: "none",
                                    }}
                                    aria-label="anchor"
                                    to="#"
                                    onClick={() => {
                                      HandelopenModel(h?._id);
                                    }}
                                    className="bt btn-icon mx-1 btn-wav waves-effec waves-ligh btn-sm "
                                  >
                                    <i className="ri-delete-bin-5-line"></i>
                                  </Button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                    </>
                  )}
                </tbody>
              </table>
            </div>

            {holidaydata?.pagination?.totalPages > 0 && (
              <div className="d-flex justify-content-end mt-3">
                <nav
                  aria-label="Page navigation"
                  className="pagination-style-1"
                >
                  <PaginationComponent
                    buttonBgColor=""
                    setPageNumber={setCurrentPage}
                    totalCount={holidaydata?.pagination?.totalPages}
                    pageNumber={currentPage}
                    style={{
                      padding: "20px",
                      background:
                        "linear-gradient(90deg, rgba(59,130,246,0.1), rgba(37,99,235,0.1))",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  />
                </nav>
              </div>
            )}
          </Card>
        </Col>

        <FilterBanModal
          handleCloseModal={handleCloseModel}
          showModal={showModel}
          setBan={setFilter}
          ban={filter}
        />
      </Row>
    </>
  );
};

export default HolidaysManageScreen;
