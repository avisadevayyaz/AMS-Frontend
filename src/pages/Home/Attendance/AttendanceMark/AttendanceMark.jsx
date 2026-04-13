import { selectAdmin, selectMarkAttendance, selectMarkAttendanceLoader, selectUserPunch, selectUserPunchLoader } from '../../../../selectors/selectors';
import AttendanceMarkScreen from '../../../../components/screens/HomeScreens/AttendanceScreen/AttendanceMarkScreen/AttendanceMarkScreen'
import { showErrorToast, showSuccessToast } from '../../../../utils/toastUtils';
import notificationSound from '../../../../utils/notificationSound';
import { getUserPunch, markAttendance } from '../redux/action';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react'

const AttendanceMark = () => {

    const [showRestrictionModal, setShowRestrictionModal] = useState(false);
    const markAttendanceLoader = useSelector(selectMarkAttendanceLoader);
    const markAttendanceSelector = useSelector(selectMarkAttendance);
    const todayUserLogsLoader = useSelector(selectUserPunchLoader);
    const todayUserLogs = useSelector(selectUserPunch);
    const admin = useSelector(selectAdmin)
    const dispatch = useDispatch();
    const today = new Date()

    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const day = today.getDate();
    const formattedDate = `${day}-${month}-${year}`;

    useEffect(() => {
        const payload = {
            attendanceId: admin?.attendanceId,
            isToday: "true",
            date: formattedDate,
        }
        dispatch(getUserPunch(payload))
    }, [markAttendanceLoader])


    const markAttendanceAction = async () => {

        if (!admin?.remoteMarkattendance) {
            setShowRestrictionModal(true);
            return;
        }

        try {
            const payload = {
                userId: admin?._id,
                isManual: true
            }

            await dispatch(markAttendance(payload))

            notificationSound.play();
            showSuccessToast(`Thank You ${admin?.name} 👏`)

        } catch (error) {
            showErrorToast(error)
        }

    }

    return (
        <AttendanceMarkScreen
            setShowRestrictionModal={setShowRestrictionModal}
            markAttendanceAction={markAttendanceAction}
            markAttendanceLoader={markAttendanceLoader}
            showRestrictionModal={showRestrictionModal}
            todayUserLogsLoader={todayUserLogsLoader}
            todayLogs={todayUserLogs}
            admin={admin}
        />
    )
}

export default AttendanceMark