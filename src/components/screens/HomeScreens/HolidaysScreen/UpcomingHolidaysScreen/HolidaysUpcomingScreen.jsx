import React from "react";
import Pageheader from "../../../../pageheader/pageheader";
import { Badge, Card, Col, InputGroup, Row, Table, Form } from "react-bootstrap";
import { RiCalendar2Line } from "react-icons/ri";
import { BsHourglassTop } from "react-icons/bs";
import moment from "moment";
import PartSelector from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector";
import { monthOptions } from "../../../../../utils/utils";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";

const HolidaysUpcomingScreen = ({
  holidaydata,
  selectedMonthYear,
  setSelectedMonthYear,
  setSearchUsers,
  searchUsers,
  setCurrentPage,
  currentPage,
}) => {
  const today = new Date();

  const holidaysmangedata = holidaydata?.data;
  const holidaySummary = holidaydata?.summary;
  const formattedHolidays = holidaysmangedata
    ?.flatMap((holiday) =>
      holiday.dates.map((date) => ({
        ...holiday,
        singleDate: new Date(date),
      }))
    )
    ?.sort((a, b) => {
      const isFutureA = a.singleDate >= today;
      const isFutureB = b.singleDate >= today;

      if (isFutureA && !isFutureB) return -1;
      if (!isFutureA && isFutureB) return 1;

      return a.singleDate - b.singleDate;
    });

  return (
    <div
      style={{
        minHeight: "100vh",
      }}
    >
      <Pageheader
        title=" Upcoming Holidays"
        heading="Holidays"
        active="Upcoming Holidays"
      />
      <Row style={{ marginBottom: "10px", gap: "20px 0" }}>
        <Col md={4}>
          <Card
            style={{
              border: "none",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",

              color: "white",
            }}
          >
            <Card.Body style={{ padding: "30px", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "15px" }}>
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "15px",
                    color: "#ffe600",
                  }}
                >
                  <RiCalendar2Line />
                </div>
              </div>
              <h3 style={{ fontSize: "2.5rem", fontWeight: "700" }}>
                {holidaySummary?.totalHolidays || 0}
              </h3>
              <p className="text-muted"> Total Holiday </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card
            style={{
              border: "none",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",

              color: "white",
            }}
          >
            <Card.Body style={{ padding: "30px", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "15px" }}>
                <BsHourglassTop size={40} color="#f39c12" />
              </div>
              <h3 style={{ fontSize: "2.5rem", fontWeight: "700" }}>
                {holidaySummary?.upcomingHoliday?.totalDates || 0}
              </h3>
              <p className="text-muted"> Upcoming Holiday </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card
            style={{
              border: "none",
              borderRadius: "15px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",

              color: "white",
            }}
          >
            <Card.Body style={{ padding: "30px", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "15px" }}>
                <i
                  className="bi bi-book"
                  style={{ fontSize: "2.5rem", color: "#3b82f6" }}
                ></i>
              </div>

              <h3 style={{ fontSize: "2.5rem", fontWeight: "300" }}>
                {holidaySummary?.latestHoliday
                  ? moment(holidaySummary.latestHoliday).format("MMMM D, ")
                  : "No Holiday"}
              </h3>

              <p className="text-muted"> Latest Holiday </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col className=" overflow-hidden">
          <Card className="custom-card table-responsive">
            <Card.Header className="py-3 px-3 d-flex justify-content-between align-items-center">
              <Card.Title>
                <h4>Upcoming Holiday Details</h4>
              </Card.Title>

              <div className="d-flex align-items-center gap-2">
                <InputGroup className="me-2">
                  <InputGroup.Text className="bg-gray border">
                    <i className="ri-search-line fs-10"></i>
                  </InputGroup.Text>
                  <Form.Control
                    onChange={(e) => setSearchUsers(e.target.value)}
                    value={searchUsers === "all" ? "" : searchUsers}
                    className="form-control form-control-sm border"
                    placeholder="Search Holidays"
                    type="text"
                  />
                </InputGroup>

                <PartSelector
                  options={monthOptions}
                  value={{
                    id: (selectedMonthYear.getMonth() + 1).toString(),
                    variant: monthOptions[selectedMonthYear.getMonth()].variant,
                  }}
                  setValue={(monthObj) => {
                    if (!monthObj) return;
                    const newDate = new Date(selectedMonthYear);
                    newDate.setMonth(parseInt(monthObj.id, 10) - 1);
                    setSelectedMonthYear(newDate);
                  }}
                />
              </div>
            </Card.Header>

            <Card.Body style={{ padding: "0" }}>
              <div style={{ overflowX: "auto" }}>
                <Table hover style={{ marginBottom: "0" }}>
                  <thead>
                    <tr
                      style={{
                        background: "#f8f9fa",
                        borderBottom: "2px solid #dee2e6",
                      }}
                    >
                      <th style={{ padding: "15px", fontWeight: "600" }}>#</th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Holiday
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Month
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Day
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Start Date
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        End Date
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Type
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Notes
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Status
                      </th>

                      <th style={{ padding: "15px", fontWeight: "600" }}>
                        Days Off
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {holidaysmangedata?.map((h, index) => (
                      <tr key={`${h._id}-${index}`}>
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

                        <td className="border px-4 py-3 text-muted text-nowrap">
                          {h.name}
                        </td>

                        <td className="border px-4 py-3 text-muted">
                          {moment(h.dates[0]).format("MMMM")}
                        </td>

                        <td className="border px-4 py-3 text-muted">
                          {moment(h.dates[0]).format("dddd")}
                        </td>

                        <td className="border px-4 py-3 text-muted text-nowrap">
                          {moment(h.dates[0]).format("MMM DD, YYYY")}
                        </td>

                        <td className="border px-4 py-3 text-muted text-nowrap">
                          {moment(h.dates[h.dates.length - 1]).format(
                            "MMM DD, YYYY"
                          )}
                        </td>

                        <td className="border px-4 py-3 text-muted">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium">
                            {h.type}
                          </span>
                        </td>

                        <td className="border px-4 py-3 text-muted text-nowrap">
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
                      </tr>
                    ))}

                    {formattedHolidays?.length === 0 && (
                      <tr>
                        <td
                          colSpan={11}
                          style={{ padding: "20px", textAlign: "center" }}
                        >
                          No holiday data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
            {holidaydata?.pagination?.totalPages > 0 && (
              <div className="d-flex justify-content-end ">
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
      </Row>
    </div>
  );
};

export default HolidaysUpcomingScreen;
