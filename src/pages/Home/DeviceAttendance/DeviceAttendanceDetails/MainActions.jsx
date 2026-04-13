import {
    selectAddDeviceAttendanceLoader,
    selectGetUserByAttendanceId,
} from "../../../../selectors/selectors";

import Smloader from "../../../../components/common/smloader/smloader";
import { useSelector } from "react-redux";
import React from "react";

const MainActions = ({
    onBack,
    onExport,
    onSave,
    check,
    canUpdate,
    updateLoader,
}) => {
    const addDeviceAttendanceLoader = useSelector(
        selectAddDeviceAttendanceLoader
    );
    const userByAttendanceIdData = useSelector(
        selectGetUserByAttendanceId
    );

    const uploadButtonDisabled = userByAttendanceIdData?.monthlyUploaded;

    const isDisabled = check
        ? !canUpdate || updateLoader
        : uploadButtonDisabled || addDeviceAttendanceLoader;

    return (
        <div className="row">
            <div className="col-xl-12">
                <div className="card custom-card">
                    <div className="card-body p-3">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={onBack}
                                >
                                    <i className="bi bi-arrow-left me-1"></i>
                                    Back to Summary
                                </button>
                            </div>

                            <div>
                                {!check && (
                                    <button
                                        className="btn btn-success btn-sm me-2"
                                        onClick={onExport}
                                    >
                                        <i className="bi bi-download me-1"></i>
                                        Export Excel
                                    </button>
                                )}

                                <button
                                    disabled={isDisabled}
                                    className="btn btn-primary btn-sm"
                                    onClick={onSave}
                                    style={{
                                        opacity: isDisabled ? 0.5 : 1,
                                        cursor: isDisabled
                                            ? "not-allowed"
                                            : "pointer",
                                    }}
                                >
                                    <i className="bi bi-cloud-upload me-1"></i>

                                    {check && updateLoader ? (
                                        <Smloader size="text-white spinner-border-sm" />
                                    ) : !check && addDeviceAttendanceLoader ? (
                                        <Smloader size="text-white spinner-border-sm" />
                                    ) : check ? (
                                        "Update"
                                    ) : (
                                        "Upload"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainActions;
