import PartSelector from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { statusOrder } from "../../../../../utils/utils";
import Pageheader from "../../../../pageheader/pageheader";
ModuleRegistry.registerModules([AllCommunityModule]);
import { useNavigate } from "react-router-dom";
import { AgGridReact } from "ag-grid-react";
import React, { useMemo } from "react";
import moment from "moment";

const DeviceAttendanceReportsScreen = ({
  monthlyEmployeeLoader,
  monthlyEmployee,
  monthlySummary,
  setColorScheme,
  selectedMonth,
  onMonthChange,
  onYearChange,
  selectedYear,
  setBaseTheme,
  monthOptions,
  colorSchemes,
  yearOptions,
  colorScheme,
  setIconSet,
  baseThemes,
  baseTheme,
  iconSets,
  iconSet,
  theme,
}) => {
  const navigate = useNavigate();


 const handleView = (data) => {
  
  navigate(`/device/attendance/reports/details/${data.user.attendanceId}`);
};


  const columnDefs = useMemo(
    () => [
      {
        headerName: "ID",
        field: "user.attendanceId",
        width: 70,
        pinned: "left",
        cellClass: "text-center fw-semibold",
      },
      {
        headerName: "Employee",
        marryChildren: true,
        children: [
          {
            headerName: "Name",
            field: "user.name",
            minWidth: 90,
            width: 110,
            cellClass: "text-dark fw-bold",
          },
          {
            headerName: "Email",
            field: "user.email",
            minWidth: 170,
            cellClass: "text-muted",
          },
        ],
      },

      {
        headerName: "Attendance Summary",
        marryChildren: true,
        children: [
          {
            headerName: "Total Days",
            field: "totalDays",
            minWidth: 110,
            width: 130,
            cellClass: "text-center",
          },
          {
            headerName: "Total Hours",
            field: "totalHours",
            minWidth: 110,
            width: 140,
            valueFormatter: (params) => params.value?.toFixed(2),
            cellClass: "text-primary fw-semibold",
          },
          {
            headerName: "Working Hours",
            field: "workingHours",
            minWidth: 110,
            width: 150,
            valueFormatter: (params) => params.value?.toFixed(2),
            cellClass: "text-info fw-semibold",
          },
        ],
      },
      {
        headerName: "Status Counts",
        marryChildren: true,
        children: [
          {
            headerName: "Present",
            valueGetter: (params) => params.data?.statusSummary?.Present ?? 0,
            minWidth: 110,
            width: 140,
            cellClass: "text-success text-center",
          },
          {
            headerName: "Holiday",
            valueGetter: (params) => params.data?.statusSummary?.Holiday ?? 0,
            minWidth: 110,
            width: 140,
            cellClass: "text-warning text-center",
          },
          {
            headerName: "Weekend",
            valueGetter: (params) => params.data?.statusSummary?.Weekend ?? 0,
            minWidth: 110,
            width: 140,
            cellClass: "text-muted text-center",
          },
        ],
      },
      {
        headerName: "Profile",
        marryChildren: true,
        children: [
          {
            headerName: "Role",
            field: "user.role",
            minWidth: 110,
            width: 140,
          },
          {
            headerName: "Position",
            field: "user.position",
            minWidth: 150,
            width: 200,
          },
          {
            headerName: "Country",
            field: "user.country",
            minWidth: 110,
            width: 140,
            cellClass: "text-capitalize",
          },
        ],
      },
      {
        headerName: "Pay & Status",
        marryChildren: true,
        children: [
          {
            headerName: "Salary",
            valueGetter: (params) =>
              params.data?.user?.salary
                ? `PKR ${params.data.user.salary.toLocaleString()}`
                : "—",
            minWidth: 120,
            width: 160,
            cellClass: "text-success fw-semibold",
          },
          {
            headerName: "Hire Date",
            valueGetter: (params) =>
              moment(params.data?.user?.hireDate).format("DD MMM YYYY"),
            minWidth: 120,
            width: 160,
          },
          {
            headerName: "Current Status",
            field: "user.status",
            minWidth: 120,
            width: 150,
            cellClass: (params) =>
              params.value === "active" ? "text-success" : "text-danger",
          },
        ],
      },

      {
        headerName: "Action",
        width: 100,
        pinned: "right",
        cellClass: "text-center fw-semibold",
        cellRenderer: (params) => {
          return (
            <div
              onClick={() => handleView(params.data)}
              className="d-flex justify-content-center"
            >
              <button
                className="btn btn-sm btn-secondary px-3 mt-2"
                style={{ borderRadius: "8px" }}
              >
                View
              </button>
            </div>
          );
        },
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      cellStyle: { fontSize: "0.9rem" },
    }),
    []
  );

  return (
    <>
      <Pageheader
        title=" Attendance List"
        heading="List Attendance"
        active="List"
      />

      {monthlySummary && (
        <div className="card-body border-top py-3">
          <div className="row g-3 align-items-stretch">
            <div className="col-12 col-md-4">
              <div className="rounded-3 border h-100 d-flex flex-column justify-content-center p-3 bg-white shadow-sm">
                <small className="text-muted text-uppercase">Total Days</small>
                <h4 className="mt-1 mb-0 fw-bold">
                  {monthlySummary.totalDays ?? "—"}
                </h4>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="rounded-3 border h-100 d-flex flex-column justify-content-center p-3 bg-white shadow-sm">
                <small className="text-muted text-uppercase">Total Hours</small>
                <h4 className="mt-1 mb-0 fw-bold">
                  {monthlySummary.totalHours ?? "—"}
                </h4>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="rounded-3 border h-100 d-flex flex-column justify-content-center p-3 bg-white shadow-sm">
                <small className="text-muted text-uppercase">
                  Working Hours
                </small>
                <h4 className="mt-1 mb-0 fw-bold">
                  {monthlySummary.workingHours ?? "—"}
                </h4>
              </div>
            </div>

            <div className="row pt-3">
              {statusOrder.map((status) => (
                <div key={status} className="col-2">
                  <div className="w-100 badge border rounded-pill bg-white text-dark py-2 shadow-sm">
                    <div className="small text-muted">{status}</div>
                    <strong className="d-block fs-5">
                      {monthlySummary.statusCounts[status] ?? 0}
                    </strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="row">
        <div className="col-xl-12">
          <div className="card custom-card">
            <div className="card-header">
              <div className="d-flex justify-content-between gap-3 align-items-center flex-wrap">
                <h6 className="card-title text-black mb-0">
                  <i className="bi bi-table me-2"></i>
                  Total Employee : {monthlyEmployee?.totalEmployee}
                </h6>

                <div className="d-flex align-items-center gap-3 mt-2 mt-md-0 flex-wrap ">
                  <div className="d-flex align-items-center gap-2">
                    <small className="text-muted mb-0">Month</small>
                    <PartSelector
                      options={monthOptions}
                      value={selectedMonth}
                      setValue={onMonthChange}
                    />
                  </div>
                  <div
                    className="vr d-none d-md-block"
                    style={{ height: "25px" }}
                  ></div>

                  <div className="d-flex align-items-center gap-2">
                    <small className="text-muted mb-0">Year</small>
                    <PartSelector
                      options={yearOptions}
                      value={selectedYear}
                      setValue={onYearChange}
                    />
                  </div>

                  <div
                    className="vr d-none d-md-block"
                    style={{ height: "25px" }}
                  ></div>

                  <div className="d-flex align-items-center">
                    <span className="me-2 text-muted fs-13">
                      <i className="bi bi-palette-fill me-1"></i>
                      Theme:
                    </span>
                    <div className="theme-selector">
                      <PartSelector
                        setValue={setBaseTheme}
                        options={baseThemes}
                        value={baseTheme}
                      />
                    </div>
                  </div>

                  <div
                    className="vr d-none d-md-block"
                    style={{ height: "25px" }}
                  ></div>

                  <div className="d-flex align-items-center">
                    <span className="me-2 text-muted fs-13">
                      <i className="bi bi-emoji-smile-fill me-1"></i>
                      Icons:
                    </span>
                    <div className="theme-selector">
                      <PartSelector
                        setValue={setIconSet}
                        options={iconSets}
                        value={iconSet}
                      />
                    </div>
                  </div>

                  <div
                    className="vr d-none d-md-block"
                    style={{ height: "25px" }}
                  ></div>

                  <div className="d-flex align-items-center">
                    <span className="me-2 text-muted fs-13">
                      <i className="bi bi-brightness-high-fill me-1"></i>
                      Mode:
                    </span>
                    <div className="theme-selector">
                      <PartSelector
                        setValue={setColorScheme}
                        options={colorSchemes}
                        value={colorScheme}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-body px-0">
              <div style={{ height: "600px", width: "100%" }}>
                <AgGridReact
                  rowData={monthlyEmployee?.users}
                  loading={monthlyEmployeeLoader}
                  enableCellTextSelection={true}
                  defaultColDef={defaultColDef}
                  suppressCellFocus={false}
                  columnDefs={columnDefs}
                  pagination={true}
                  domLayout="normal"
                  theme={theme}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeviceAttendanceReportsScreen;
