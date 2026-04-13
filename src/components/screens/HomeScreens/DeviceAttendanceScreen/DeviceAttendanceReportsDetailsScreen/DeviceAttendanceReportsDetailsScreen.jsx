import UserSummaryCard from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/UserSummaryCard";
import MonthlySummary from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/MonthlySummary";
import PartSelector from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector";
import MainActions from "../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/MainActions";
import Pageheader from "../../../../pageheader/pageheader";
import { AgGridReact } from "ag-grid-react";
import React, { useMemo, useRef, useState } from "react";


const DeviceAttendanceReportsDetailsScreen = ({
  attendanceData,
  userInfo,
  summary,
  onBack,
  colorSchemes,
  colorScheme,
  setColorScheme,
  baseThemes,
  baseTheme,
  setBaseTheme,
  iconSet,
  iconSets,
  setIconSet,
   updateLoader,
  theme,
  updateEmployeeAttendance,
  setCanUpdate,
  setUpdatedRow,
  canUpdate,
  handleUpdate
}) => {

  const AttendanceStatusCellRenderer = (props) => {
    const isManual = props.value;
    return (
      <span className={`badge ${isManual ? 'bg-primary' : 'bg-warning text-'}`}>
        {isManual ? 'Manual' : 'Device'}
      </span>
    );
  };

  const StatusCellRenderer = (props) => {
    const status = props.value;
    const badgeClass = {
      'Present': 'bg-success',
      'Absent': 'bg-danger',
      'Leave': 'bg-warning',
      'Weekend': 'bg-info',
      'Holiday': 'bg-secondary',
    }[status] || 'bg-secondary';

    return (
      <span className={`badge ${badgeClass}`}>
        {status}
      </span>
    );
  };
  const gridRef = useRef(null);
  const [selectedRow, setSelectedRow] = useState(null);
const columnDefs = useMemo(
  () => [
    {
      headerName: "",
      checkboxSelection: true,
      headerCheckboxSelection: false,
      width: 50,
      pinned: "left",
    },
    {
      headerName: "#",
      valueGetter: "node.rowIndex + 1",
      width: 60,
      pinned: "left",
      editable: false,
    },
    {
      headerName: "Date",
      field: "date",
      width: 120,
      pinned: "left",
      editable: false,
    },
    {
      headerName: "Day",
      field: "day",
      width: 110,
      editable: false,
    },

    {
      headerName: "Check In",
      field: "checkIn",
      width: 100,
      editable: (params) => params.node.isSelected(),
    },
    {
      headerName: "Break In",
      field: "breakIn",
      width: 100,
      editable: (params) => params.node.isSelected(),
    },
    {
      headerName: "Break Out",
      field: "breakOut",
      width: 110,
      editable: (params) => params.node.isSelected(),
    },
    
    {
      headerName: "Temp Break Out",
      field: "tempBreakOut",
      width: 150,
      editable: false,
      tooltipValueGetter: (params) => {
        const breaks = params.data.tempBreaks || [];
        return breaks
          .map((b, i) => `Break ${i + 1}: ${b.breakOut}`)
          .join("\n");
      },
    },
    {
      headerName: "Temp Break In",
      field: "tempBreakIn",
      width: 140,
      editable: false,
      tooltipValueGetter: (params) => {
        const breaks = params.data.tempBreaks || [];
        return breaks
          .map((b, i) => `Break ${i + 1}: ${b.breakIn}`)
          .join("\n");
      },
    },

    {
      headerName: "Check Out",
      field: "checkOut",
      width: 110,
      editable: (params) => params.node.isSelected(),
    },

    {
      headerName: "Total Hours",
      field: "totalHours",
      width: 120,
      editable: false,
      valueFormatter: (params) =>
        params.value ? `${params.value}h` : "-",
    },
    {
      headerName: "Working Hours",
      field: "workingHours",
      width: 140,
      editable: false,
      valueFormatter: (params) =>
        params.value ? `${params.value}h` : "-",
      cellStyle: (params) => {
        const hours = parseFloat(params.value);
        if (hours >= 8)
          return { backgroundColor: "#d4edda", fontWeight: "bold" };
        if (hours >= 6) return { backgroundColor: "#fff3cd" };
        return { backgroundColor: "#f8d7da" };
      },
    },

    {
      headerName: "Attendance Status",
      field: "isManual",
      width: 110,
      cellRenderer: AttendanceStatusCellRenderer,
      editable: (params) => params.node.isSelected(),
      cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: ["true", "false"],
      },
    },
    {
      headerName: "Status",
      field: "status",
      width: 110,
      cellRenderer: StatusCellRenderer,
      editable: (params) => params.node.isSelected(),
      cellEditor: "agSelectCellEditor",
      cellEditorParams: {
        values: ["Present", "Absent", "Leave", "Weekend", "Holiday"],
      },
      pinned: "right",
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
        title="Device Attendance Reports Details"
        heading="Device Attendance"
        active="Reports Details"
      />

      <UserSummaryCard monthlySummary={summary} userInfo={userInfo?.user} />

      <MonthlySummary monthlySummary={summary} />

      <MainActions
        onBack={onBack}
        onSave={handleUpdate}
        check={true}
        canUpdate={canUpdate}
         updateLoader={ updateLoader}
      />


      <div className="row">
        <div className="col-xl-12">
          <div className="card custom-card">
            <div className="card-header">
              <div className="d-flex justify-content-between gap-5 align-items-center flex-wrap">
                <h6 className="card-title mb-0">
                  <i className="bi bi-table me-2"></i>
                  {/* {moment(selectedMonth, 'YYYY-MM').format('MMMM YYYY')} */}
                  Attendance Records
                </h6>

                <div className="d-flex align-items-center gap-3 mt-2 mt-md-0 flex-wrap ">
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
              <div style={{ height: "600px", width: "100%" }}>
                <AgGridReact
                  ref={gridRef}
                  rowSelection="single"
                  suppressRowClickSelection={true}
                  rowData={attendanceData}
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}

                  onSelectionChanged={() => {
                    const selected = gridRef.current.api.getSelectedRows();

                    if (selected.length > 0) {
                      setSelectedRow(selected[0]);
                      setUpdatedRow(selected[0]);
                      setCanUpdate(true);     
                    } else {
                      setSelectedRow(null);
                      setUpdatedRow(null);
                      setCanUpdate(false);   
                    }
                  }}

                  onCellValueChanged={(params) => {
                    setUpdatedRow(params.data);
                    setSelectedRow(params.data);
                  }}

                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeviceAttendanceReportsDetailsScreen;
