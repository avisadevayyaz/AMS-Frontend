import UserSummaryCard from '../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/UserSummaryCard';
import TempBreaksModal from '../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/TempBreaksModal';
import MonthlySummary from '../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/MonthlySummary';
import PartSelector from '../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/PartSelector';
import MainActions from '../../../../../pages/Home/DeviceAttendance/DeviceAttendanceDetails/MainActions';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import Pageheader from '../../../../pageheader/pageheader';
ModuleRegistry.registerModules([AllCommunityModule]);
import React, { useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import moment from 'moment';

const DeviceAttendanceDetailsScreen = ({
    handleTempBreaksSave,
    onCellValueChanged,
    attendanceData = [],
    setColorScheme,
    monthlySummary,
    setBaseTheme,
    selectedMonth,
    colorSchemes,
    colorScheme,
    setIconSet,
    baseThemes,
    baseTheme,
    onExport,
    iconSets,
    userInfo,
    iconSet,
    loader,
    onBack,
    onSave,
    theme,
}) => {


    const [modalData, setModalData] = useState({
        isOpen: false,
        rowData: null,
        date: '',
        day: ''
    });

    const TempBreakCellRenderer = (props) => {
        const tempBreaks = props.data.tempBreaks || [];
        const count = tempBreaks.length;
        const field = props.colDef.field;

        if (count === 0) {
            return <span className="text-muted">-</span>;
        }

        const handleClick = () => {
            setModalData({
                isOpen: true,
                rowData: props.data,
                date: props.data.date,
                day: props.data.day
            });
        };

        return (
            <div
                className="temp-break-cell d-inline-flex align-items-center gap-1"
                style={{ cursor: 'pointer' }}
                onClick={handleClick}
            >
                <span className="badge bg-info text-white px-2 py-1">
                    {count} break{count > 1 ? 's' : ''}
                </span>
                <i className="bi bi-pencil-square text-primary"></i>
            </div>
        );
    };

    const handleModalClose = () => {
        setModalData({
            isOpen: false,
            rowData: null,
            date: '',
            day: ''
        });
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

    const AttendanceStatusCellRenderer = (props) => {
        const isManual = props.value;
        return (
            <span className={`badge ${isManual ? 'bg-primary' : 'bg-warning text-'}`}>
                {isManual ? 'Manual' : 'Device'}
            </span>
        );
    };

    const columnDefs = useMemo(() => [
        {
            headerName: '#',
            valueGetter: 'node.rowIndex + 1',
            width: 60,
            pinned: 'left',
            editable: false
        },
        {
            headerName: 'Date',
            field: 'date',
            width: 120,
            pinned: 'left',
            editable: false
        },
        {
            headerName: 'Day',
            field: 'day',
            width: 110,
            editable: false
        },
        {
            headerName: 'Check In',
            field: 'checkIn',
            width: 100,
            editable: true
        },
        {
            headerName: 'Break Out',
            field: 'breakOut',
            width: 110,
            editable: true,
        },
        {
            headerName: 'Break In',
            field: 'breakIn',
            width: 100,
            editable: true
        },
        {
            headerName: 'Temp Break Out',
            field: 'tempBreakOut',
            width: 150,
            cellRenderer: TempBreakCellRenderer,
            editable: false,
            tooltipValueGetter: (params) => {
                const breaks = params.data.tempBreaks || [];
                return breaks.map((b, i) => `Break ${i + 1}: ${b.breakOut}`).join('\n');
            }
        },
        {
            headerName: 'Check Out',
            field: 'checkOut',
            width: 110,
            editable: true
        },
        {
            headerName: 'Total Hours',
            field: 'totalHours',
            width: 120,
            editable: false,
            valueFormatter: params => params.value ? `${params.value}h` : '-'
        },
        {
            headerName: 'Working Hours',
            field: 'workingHours',
            width: 140,
            editable: false,
            valueFormatter: params => params.value ? `${params.value}h` : '-',
            cellStyle: params => {
                const hours = parseFloat(params.value);
                if (hours >= 8) return { backgroundColor: '#d4edda', fontWeight: 'bold' };
                if (hours >= 6) return { backgroundColor: '#fff3cd' };
                return { backgroundColor: '#f8d7da' };
            }
        },
        {
            headerName: 'Attendance Status',
            field: 'isManual',
            width: 110,
            cellRenderer: AttendanceStatusCellRenderer,
            cellEditor: 'agSelectCellEditor',
            cellEditorParams: {
                values: ['true', 'false']
            },
        },
        {
            headerName: 'Status',
            field: 'status',
            width: 110,
            cellRenderer: StatusCellRenderer,
            editable: true,
            cellEditor: 'agSelectCellEditor',
            cellEditorParams: {
                values: ['Present', 'Absent', 'Leave', 'Weekend', 'Holiday']
            },
            pinned: 'right'
        },

    ], []);

    const defaultColDef = useMemo(() => ({
        sortable: true,
        filter: true,
        resizable: true
    }), []);

    return (
        <>
            <Pageheader
                title="Employee Attendance Details"
                heading="Device Attendance"
                active="Details"
            />

            <UserSummaryCard
                monthlySummary={monthlySummary}
                userInfo={userInfo}
            />
            <MonthlySummary
                monthlySummary={monthlySummary}
            />

            <MainActions
                onExport={onExport}
                onBack={onBack}
                onSave={onSave}
            />

            <div className="row">
                <div className="col-xl-12">
                    <div className="card custom-card">

                        <div className="card-header">
                            <div className="d-flex justify-content-between gap-5 align-items-center flex-wrap">
                                <h6 className="card-title mb-0">
                                    <i className="bi bi-table me-2"></i>
                                    {moment(selectedMonth, 'YYYY-MM').format('MMMM YYYY')} Attendance Records
                                </h6>

                                <div className="d-flex align-items-center gap-3 mt-2 mt-md-0 flex-wrap "
                                >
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

                                    <div className="vr d-none d-md-block" style={{ height: '25px' }}></div>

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

                                    <div className="vr d-none d-md-block" style={{ height: '25px' }}></div>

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
                            <div style={{ height: '600px', width: '100%' }}>
                                <AgGridReact
                                    onCellValueChanged={onCellValueChanged}
                                    enableCellTextSelection={true}
                                    defaultColDef={defaultColDef}
                                    suppressCellFocus={false}
                                    rowData={attendanceData}
                                    columnDefs={columnDefs}
                                    pagination={true}
                                    domLayout='normal'
                                    loading={loader}
                                    theme={theme}
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <TempBreaksModal
                onSave={handleTempBreaksSave}
                rowData={modalData.rowData}
                onClose={handleModalClose}
                isOpen={modalData.isOpen}
                date={modalData.date}
                day={modalData.day}
            />

            {loader && (
                <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ background: 'rgba(0,0,0,0.5)', zIndex: 9999 }}>
                    <div className="text-center">
                        <div className="spinner-border text-light mb-3" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="text-white">Loading attendance data...</p>
                    </div>
                </div>
            )}
        </>
    );
};

export default DeviceAttendanceDetailsScreen;

