import React from "react";
import moment from "moment";
import Pageheader from "../../../../pageheader/pageheader";
import PaginationComponent from "../../../../common/PaginationComponent/PaginationComponent";
import { Form } from "react-bootstrap";

const LeavesHistoryScreen = ({
  leaves,
  summary,
  pagination,
  loader,
  setCurrentPage,
  selectedMonthYear,
  setSelectedMonthYear
}) => {
  return (
    <div className="w-100">
      <Pageheader
        title="My Leave History"
        heading="Leaves"
        active="Leave History"
      />

      <p className="mb-3 text-muted">
        View all your previous leave applications with details and status.
      </p>

{/* Summary Section */}
{summary && (
  <div className="card shadow-sm p-3 mb-3" style={{ borderRadius: "12px" }}>
    <h5 className="fw-bold mb-3" style={{ color: "black" }}>Summary</h5>

    <div className="row g-3">
      <div className="col-md-3">
        <div className="p-3 bg-light rounded border">
          <small className="text-muted">Total Leaves Taken</small>
          <h5 className="mt-1 text-primary">{summary.totalLeavesTaken}</h5>
        </div>
      </div>

      <div className="col-md-3">
        <div className="p-3 bg-light rounded border">
          <small className="text-muted">Monthly Leaves</small>
          <h5 className="mt-1 text-success">{summary.monthlyLeavesTaken}</h5>
        </div>
      </div>

      <div className="col-md-3">
        <div className="p-3 bg-light rounded border">
          <small className="text-muted">Total Leave Days</small>
          <h5 className="mt-1 text-dark">{summary.totalLeaveDays}</h5>
        </div>
      </div>

      <div className="col-md-3">
        <div className="p-3 bg-light rounded border">
          <small className="text-muted">Yearly Allowed Leaves</small>
          <h5 className="mt-1">{summary.yearlyAllowedLeaves}</h5>
        </div>
      </div>

      <div className="col-md-3">
        <div className="p-3 bg-light rounded border">
          <small className="text-muted">Remaining Leaves</small>
          <h5 className="mt-1 text-danger">{summary.remainingLeaves}</h5>
        </div>
      </div>

      {/* Leaves by Type */}
      <div className="col-md-12">
        <div className="p-3 bg-light rounded border mt-2">
          <small className="text-muted">Leaves By Type</small>
          <div className="mt-2">
            {Object.entries(summary.leavesByType || {}).map(([type, count]) => (
              <span
                key={type}
                className="badge bg-primary mx-1 px-3 py-2 text-capitalize"
              >
                {type}: {count}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)}

      <div className="custom-card card table-responsive shadow-sm">
        

        <div className="card-header py-3 px-3 d-flex justify-content-between align-items-center flex-wrap">
          <h5
            className="mb-0 fw-bold"
            style={{ fontSize: "1.3rem", color: "black" }}
          >
            Total Leaves:{" "}
            <span className="text-primary">{summary?.totalLeavesTaken || 0}</span>
          </h5>

          <Form.Control
            type="month"
            name="selectedMonthYear"
            value={selectedMonthYear ? moment(selectedMonthYear).format("YYYY-MM") : ""}
            onChange={(e) => {
              const date = e.target.value ? new Date(e.target.value + "-01") : new Date();
              setSelectedMonthYear(date);
              setCurrentPage(1); 
            }}
            className="form-control shadow-sm border"
            style={{
              width: "200px",
              cursor: "pointer",
              borderRadius: "8px",
              height: "37px",
            }}
          />
        </div>

        {loader ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-hover table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Leave Type</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Total Days</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Applied On</th>
                  </tr>
                </thead>

                <tbody>
                  {(!leaves || leaves.length === 0) ? (
                    <tr>
                      <td colSpan={8} className="text-center py-5">
                        <i className="ri-file-list-3-line text-muted" style={{ fontSize: "3rem" }}></i>
                        <h5 className="text-muted mb-0">No History Found</h5>
                        <p className="text-muted small mb-0">
                          You have no previous leave records.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    leaves.map((item, index) => (
                      <tr key={item._id}>
                        <td>
                          <span className="badge bg-light text-dark px-3 py-2">
                            {index + 1}
                          </span>
                        </td>

                        <td className="text-capitalize">
                          <span className="badge bg-primary px-3 py-2">
                            {item.leaveType}
                          </span>
                        </td>

                        <td>{moment(item.fromDate).format("DD-MM-YYYY")}</td>
                        <td>{moment(item.toDate).format("DD-MM-YYYY")}</td>

                        <td><b>{item.totalDays}</b></td>

                        <td className="text-truncate" style={{ maxWidth: "160px" }}>
                          {item.reason}
                        </td>

                        <td>
                          <span
                            className={`badge px-3 py-2 text-capitalize ${
                              item.status === "approved"
                                ? "bg-success"
                                : item.status === "rejected"
                                ? "bg-danger"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td>{moment(item.createdAt).format("DD-MM-YYYY")}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {summary?.totalLeavesTaken > 0 && (
              <div className="text-end d-flex justify-content-end ">
          <nav aria-label="Page navigation" className="pagination-style-1 mx-4">
                <PaginationComponent
                  pageNumber={pagination?.page}
                  totalCount={Math.ceil(summary?.totalLeavesTaken / pagination?.limit)}
                  setPageNumber={setCurrentPage}
                  buttonBgColor="bg-primary-gradient"
                />
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LeavesHistoryScreen;
