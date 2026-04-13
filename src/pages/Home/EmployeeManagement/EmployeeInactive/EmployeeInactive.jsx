import EmployeeInactiveScreen from '../../../../components/screens/HomeScreens/EmployeeManagementScreens/EmployeeInactiveScreen/EmployeeInactiveScreen';
import { selectUsers, selectUsersLoader, selectUsersUpdateLoader } from '../../../../selectors/selectors';
import { showErrorToast, showSuccessToast, showWarningToast } from '../../../../utils/toastUtils';
import { getFieldSortState, handleSort } from '../../../../utils/utils';
import { updateUsers } from '../../../Login/redux/action';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react'
import { getAllUsers } from '../redux/action';
import { useDebounce } from 'use-debounce';

const EmployeeInactive = () => {
    const updateLoader = useSelector(selectUsersUpdateLoader);
    const [showBanModel, setShowBanModel] = useState(false);
    const usersLoader = useSelector(selectUsersLoader);
    const [searchUsers, setSearchUsers] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [isChecked, setIsChecked] = useState(false);
    const [sortFields, setSortFields] = useState([]);
    const users = useSelector(selectUsers);
    const [ban, setBan] = useState("all");
    const [ind, setInd] = useState(-1);
    const dispatch = useDispatch();
    const limit = 10;
    const [searchTermDebounced] = useDebounce(searchUsers, 300);
    const hasFilters = searchUsers === "" && ban === "all";
    const sort = sortFields.length > 0 ? sortFields : [];


    useEffect(() => {
        const credentials = {
            status: ban === "all" ? "" : ban,
            search: searchTermDebounced,
            currentPage: currentPage,
            isSuspended: true,
            limit: limit,
            sort: sort,

        }
        dispatch(getAllUsers(credentials));
    }, [dispatch, currentPage, searchTermDebounced, ban, sortFields, isChecked])

    const handleToggleBan = async (email, isChecked, index, id) => {
        try {
            setInd(index);
            const payload = { id, email, status: isChecked ? "suspended" : "active" };

            setIsChecked(true);
            await dispatch(updateUsers(payload, users));

            let message = isChecked
                ? "User suspended successfully"
                : "User un-suspended successfully";

            showWarningToast(message);
        } catch (err) {
            showErrorToast(err);
        } finally {
            setInd(-1);
            setIsChecked(false);

        }
    };

    const handleCloseBanModel = () => {
        setShowBanModel(false);
    }

    const handleShowBanModel = () => {
        setShowBanModel(true);
    }

    const handleSortLocal = (field) => {
        handleSort(field, sortFields, setSortFields);
    };

    const getFieldSortStateLocal = (field) => {
        return getFieldSortState(field, sortFields);
    };

    const clearSorting = () => {
        setSortFields([]);
    };



    return (
        <>
            <EmployeeInactiveScreen
                getFieldSortState={getFieldSortStateLocal}
                handleCloseBanModel={handleCloseBanModel}
                handleShowBanModel={handleShowBanModel}
                handleBanChange={handleToggleBan}
                setCurrentPage={setCurrentPage}
                setSearchUsers={setSearchUsers}
                handleSort={handleSortLocal}
                clearSorting={clearSorting}
                showBanModel={showBanModel}
                searchUsers={searchUsers}
                currentPage={currentPage}
                hasFilters={hasFilters}
                sortFields={sortFields}
                loader={usersLoader}
                setBan={setBan}
                limit={limit}
                users={users}
                ban={ban}
                ind={ind}
            />

        </>
    )
}

export default EmployeeInactive