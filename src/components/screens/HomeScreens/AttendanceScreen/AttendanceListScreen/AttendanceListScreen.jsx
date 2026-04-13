import { PuffLoader } from "react-spinners";
import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
ModuleRegistry.registerModules([AllCommunityModule]);
import Pageheader from "../../../../pageheader/pageheader";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import PartSelector from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector";
// import PartSelector from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector";

const AttendanceListScreen = ({
  attendanceData,
  setColorScheme,
  colorSchemes,
  setBaseTheme,
  colorScheme,
  baseThemes,
  setIconSet,
  baseTheme,
  iconSets,
  monthOptions,
  selectedMonth,
  onMonthChange,
  iconSet,
  loader,
  theme,
}) => {
  const rowData = useMemo(() => {
    return attendanceData?.map((item) => ({
      ...item,
      tempBreakOut: item.tempBreaks?.map((b) => b.breakOut).join(", ") || "-",
      tempBreakIn: item.tempBreaks?.map((b) => b.breakIn).join(", ") || "-",
    }));
  }, [attendanceData]);

  const AttendanceStatusRenderer = (props) => {
    const isManual = props.value === true || props.value === "true";

    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        {isManual ? (
          <i
            className="bi bi-check-square-fill"
            style={{ color: "#ff9800", fontSize: "20px" }}
          ></i>
        ) : (
          <i
            className="bi bi-square"
            style={{ color: "#4caf50", fontSize: "20px" }}
          ></i>
        )}
      </div>
    );
  };

  const columnDefs = useMemo(
    () => [
      {
        headerName: "#",
        valueGetter: "node.rowIndex + 1",
        width: 60,
        pinned: "left",
      },
      { headerName: "Name", field: "name", width: 120 },
      { headerName: "Date", field: "date", width: 120, pinned: "left" },
      { headerName: "Day", field: "day", width: 110 },
      { headerName: "Check In", field: "checkIn", width: 100, editable: true },
      {
        headerName: "Break Out",
        field: "breakOut",
        width: 110,
      },
      { headerName: "Break In", field: "breakIn", width: 100, editable: true },
      {
        headerName: "Temp Break Out",
        field: "tempBreakOut",
        width: 150,

        tooltipValueGetter: (params) => params.data.tempBreakOut,
      },
      {
        headerName: "Temp Break In",
        field: "tempBreakIn",
        width: 140,

        tooltipValueGetter: (params) => params.data.tempBreakIn,
      },
      {
        headerName: "Check Out",
        field: "checkOut",
        width: 110,
      },
      {
        headerName: "Total Hours",
        field: "totalHours",
        width: 120,

        valueFormatter: (params) => (params.value ? `${params.value}h` : "-"),
      },
      {
        headerName: "Working Hours",
        field: "workingHours",
        width: 140,

        valueFormatter: (params) => (params.value ? `${params.value}h` : "-"),
        cellStyle: (params) => {
          const hours = parseFloat(params.value);
          if (hours >= 8)
            return { backgroundColor: "#d4edda", fontWeight: "bold" };
          if (hours >= 6) return { backgroundColor: "#fff3cd" };
          return { backgroundColor: "#f8d7da" };
        },
      },
      {
        headerName: "Status",
        field: "status",
        width: 110,
        cellStyle: (params) => {
          const status = params.value?.toLowerCase();
          switch (status) {
            case "present":
              return {
                backgroundColor: "#d4edda",
                color: "#155724",
                fontWeight: "bold",
              };
            case "absent":
              return {
                backgroundColor: "#f8d7da",
                color: "#721c24",
                fontWeight: "bold",
              };
            case "leave":
              return {
                backgroundColor: "#d1ecf1",
                color: "#0c5460",
                fontWeight: "bold",
              };
            case "weekend":
              return {
                backgroundColor: "#e2e3e5",
                color: "#383d41",
                fontWeight: "bold",
              };
            case "holiday":
              return {
                backgroundColor: "#fff3cd",
                color: "#856404",
                fontWeight: "bold",
              };
            case "late":
              return {
                backgroundColor: "#ffe5cc",
                color: "#cc5200",
                fontWeight: "bold",
              };
            case "half-day":
              return {
                backgroundColor: "#fff9e6",
                color: "#997a00",
                fontWeight: "bold",
              };
            default:
              return { backgroundColor: "#f8f9fa", color: "#212529" };
          }
        },
        cellEditor: "agSelectCellEditor",
        cellEditorParams: {
          values: [
            "Present",
            "Absent",
            "Leave",
            "Weekend",
            "Holiday",
            "Late",
            "Half-Day",
          ],
        },
      },
      {
        headerName: "Attendance Status",
        field: "isManual",
        width: 180,
        cellRenderer: AttendanceStatusRenderer,
        cellStyle: (params) => {
          const isManual = params.value === true || params.value === "true";
          if (isManual) {
            return { backgroundColor: "#fff3e0" };
          }
          return { backgroundColor: "#e8f5e9" };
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
    }),
    []
  );

  return (
    <>
      <Pageheader
        title="Attendance List "
        heading="Attendance List"
        active="List "
      />

      {loader ? (
        <div
          className="d-flex justify-content-center align-items-center py-4"
          style={{ height: "100vh" }}
        >
          <PuffLoader color="#3498db" size={60} />
        </div>
      ) : (
        <div className="row">
          <div className="col-xl-12">
            <div className="card custom-card">
              <div className="card-header">
                <div className="d-flex justify-content-between gap-5 align-items-center flex-wrap">
                  <h6 className="card-title mb-0">
                    <i className="bi bi-table me-2"></i>
                    Attendance Records
                  </h6>

                  <div className="d-flex align-items-center gap-3 mt-2 mt-md-0 flex-wrap ">
                    <div className="d-flex align-items-center gap-2">
                      <small className="text-muted mb-0">Month</small>
                      <PartSelector
                        setValue={onMonthChange}
                        options={monthOptions}
                        value={selectedMonth}
                      />
                    </div>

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

              <div className="card-body">
                {!attendanceData || attendanceData.length === 0 ? (
                  <div
                    className="d-flex flex-column align-items-center justify-content-center"
                    style={{ height: "400px" }}
                  >
                    <i
                      className="bi bi-calendar-x"
                      style={{
                        fontSize: "4rem",
                        color: "#6c757d",
                        marginBottom: "1rem",
                      }}
                    ></i>
                    <h5 className="text-muted">No Attendance Found</h5>
                    <p className="text-muted">
                      No attendance records available for this user in the
                      selected month.
                    </p>
                  </div>
                ) : (
                  <div style={{ height: "600px", width: "100%" }}>
                    <AgGridReact
                      enableCellTextSelection={true}
                      defaultColDef={defaultColDef}
                      suppressCellFocus={false}
                      columnDefs={columnDefs}
                      domLayout="normal"
                      pagination={true}
                      rowData={rowData}
                      loading={false}
                      theme={theme}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AttendanceListScreen;
