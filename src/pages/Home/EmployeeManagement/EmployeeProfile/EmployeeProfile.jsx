import EmployeeProfileScreen from '../../../../components/screens/HomeScreens/EmployeeManagementScreens/EmployeeProfileScreen/EmployeeProfileScreen'
import { selectUser, selectUserLoader } from '../../../../selectors/selectors';
import { useDispatch, useSelector } from 'react-redux';
import { getSpecificUser } from '../redux/action';
import { useParams } from 'react-router-dom';
import React, { useEffect } from 'react'

const EmployeeProfile = () => {

    const userLoader = useSelector(selectUserLoader);
    const user = useSelector(selectUser);
    const dispatch = useDispatch();
    const { id } = useParams();

    useEffect(() => {
        dispatch(getSpecificUser(id));
    }, [])

    return (
        <EmployeeProfileScreen
            userLoader={userLoader}
            user={user?.user}
        />
    )
}

export default EmployeeProfile