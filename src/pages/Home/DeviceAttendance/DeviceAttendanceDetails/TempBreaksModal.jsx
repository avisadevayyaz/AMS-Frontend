import React, { useState, useEffect, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import moment from 'moment';

const TempBreaksModal = ({ isOpen, onClose, rowData, onSave, date, day }) => {

    const [originalData, setOriginalData] = useState(null);
    const [tempBreaks, setTempBreaks] = useState([]);

    useEffect(() => {
        if (rowData) {
            setOriginalData(JSON.parse(JSON.stringify(rowData)));
        } else {
            setOriginalData(null);
        }
    }, [rowData]);

    useEffect(() => {
        if (rowData && rowData.tempBreaks) {
            const breaksWithIds = rowData.tempBreaks.map((breakItem, index) => ({
                id: index,
                breakOut: breakItem.breakOut,
                breakIn: breakItem.breakIn,
                duration: breakItem.duration || calculateDuration(breakItem.breakOut, breakItem.breakIn)
            }));
            setTempBreaks(breaksWithIds);
        } else {
            setTempBreaks([]);
        }
    }, [rowData]);

    const calculateDuration = (breakOut, breakIn) => {
        if (!breakOut || !breakIn) return 0;
        const out = moment(breakOut, 'HH:mm');
        const inTime = moment(breakIn, 'HH:mm');
        return inTime.diff(out, 'minutes');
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
            headerName: 'Break Out',
            field: 'breakOut',
            width: 200,
            editable: true,
            cellEditor: 'agTextCellEditor',
            cellEditorParams: {
                maxLength: 5,
                useFormatter: true
            },
            valueFormatter: (params) => params.value || '-'
        },
        {
            headerName: 'Break In',
            field: 'breakIn',
            width: 200,
            editable: true,
            cellEditor: 'agTextCellEditor',
            cellEditorParams: {
                maxLength: 5,
                useFormatter: true
            },
            valueFormatter: (params) => params.value || '-'
        },
        {
            headerName: 'Duration (Minutes)',
            field: 'duration',
            width: 310,
            editable: false,
            valueGetter: (params) => {
                return calculateDuration(params.data.breakOut, params.data.breakIn);
            },
            valueFormatter: (params) => {
                const duration = params.value;
                if (duration === 0 || !duration) return '-';
                const hours = Math.floor(duration / 60);
                const minutes = duration % 60;
                if (hours > 0) {
                    return `${hours}h ${minutes}m`;
                }
                return `${minutes}m`;
            }
        },
    ], []);

    const defaultColDef = useMemo(() => ({
        sortable: true,
        filter: false,
        resizable: true
    }), []);

    const handleCellValueChanged = (params) => {
        const updatedBreaks = tempBreaks.map(breakItem => {
            if (breakItem.id === params.data.id) {
                const updated = {
                    ...breakItem,
                    [params.field]: params.newValue
                };
                updated.duration = calculateDuration(updated.breakOut, updated.breakIn);
                return updated;
            }
            return breakItem;
        });

        console.log("updatedBreaks...", updatedBreaks)
        setTempBreaks(updatedBreaks);
    };

    const handleSave = () => {

        if (!originalData) {
            console.error('Original data not available');
            return;
        }
        const updatedBreaks = tempBreaks.map(breakItem => ({
            breakOut: breakItem.breakOut,
            breakIn: breakItem.breakIn,
            duration: breakItem.duration
        }));

        onSave(originalData, updatedBreaks);
        onClose();
    };

    const handleCancel = () => {
        if (originalData && originalData.tempBreaks) {
            const breaksWithIds = originalData.tempBreaks.map((breakItem, index) => ({
                id: index,
                breakOut: breakItem.breakOut,
                breakIn: breakItem.breakIn,
                duration: breakItem.duration
            }));
            setTempBreaks(breaksWithIds);
        }
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="modal fade show"
            style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
            tabIndex="-1"
        >
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="bi bi-clock-history me-2"></i>
                            Edit Temp Breaks - {day}, {date}
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={handleCancel}
                        ></button>
                    </div>
                    <div className="modal-body">
                        <div className="ag-theme-alpine" style={{ height: '400px', width: '100%' }}>
                            <AgGridReact
                                onCellValueChanged={handleCellValueChanged}
                                enableCellTextSelection={true}
                                defaultColDef={defaultColDef}
                                suppressCellFocus={false}
                                columnDefs={columnDefs}
                                rowData={tempBreaks}
                                pagination={false}
                                domLayout='normal'
                            />
                        </div>
                        {tempBreaks.length === 0 && (
                            <div className="text-center py-5 text-muted">
                                <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                                No temp breaks recorded. Click "Add New Break" to add one.
                            </div>
                        )}
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            <i className="bi bi-x-circle me-1"></i>
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleSave}
                        >
                            <i className="bi bi-check-circle me-1"></i>
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TempBreaksModal;