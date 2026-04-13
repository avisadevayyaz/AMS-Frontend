import { selectAdmin, selectDeleteDepartmentLoader, selectDepartment, selectDepartmentLoader, selectDepartments, selectDepartmentsLoader, selectUpdateDepartmentLoader, selectUpdateDepartments, selectUsers } from '../../../../selectors/selectors';
import ManageDepartmentsScreen from '../../../../components/screens/HomeScreens/DepartmentsScreens/ManageDepartmentsScreen/ManageDepartmentsScreen'
import DeleteDepartmentModal from '../../../../components/screens/HomeScreens/DepartmentsScreens/ManageDepartmentsScreen/DeleteDepartmentModel';
import AddDepartmentModal from '../../../../components/screens/HomeScreens/DepartmentsScreens/ManageDepartmentsScreen/AddDepartmentModel';
import { addDepartment, deleteDepartment, getAllDepartments, updateDepartment } from '../redux/action';
import MessageModel from '../../../../components/Model/MessageModel/MessageModel';
import { showErrorToast, showSuccessToast } from '../../../../utils/toastUtils';
import { getAllUsers } from '../../EmployeeManagement/redux/action';
import { useDispatch, useSelector } from 'react-redux';
import React, { useEffect, useState } from 'react'
import { useDebounce } from 'use-debounce';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const ManageDepartments = () => {

    const [showAddDepartmentModal, setShowAddDepartmentModal] = useState(false);
    const updateDepartmentLoader = useSelector(selectUpdateDepartmentLoader);
    const deleteDepartmentLoader = useSelector(selectDeleteDepartmentLoader);
    const [showMessageModal, setShowMessageModal] = useState(false);
    const departmentsLoader = useSelector(selectDepartmentsLoader);
    const departmentLoader = useSelector(selectDepartmentLoader);
    const [selectedDeptId, setSelectedDeptId] = useState(null);
    const [selectedMessage, setSelectedMessage] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);
    const [showDelModel, setShowDelModel] = useState(false);
    const [updateMode, setUpdateMode] = useState(false);
    const departments = useSelector(selectDepartments);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');
    const department = useSelector(selectDepartment);
    const admin = useSelector(selectAdmin);
    const users = useSelector(selectUsers);
    const dispatch = useDispatch();
    const limit = 10;
    const [searchTermDebounced] = useDebounce(searchTerm, 300);

    useEffect(() => {
        const credentials = {
            search: searchTermDebounced,
            currentPage: 1,
            limit: 100,
        }
        dispatch(getAllUsers(credentials));
    }, [searchTermDebounced])

    useEffect(() => {
        const credentials = {
            currentPage: currentPage,
            limit: limit,
        }
        dispatch(getAllDepartments(credentials));
    }, [currentPage, updateDepartmentLoader, deleteDepartmentLoader])

    const formik = useFormik({
        initialValues: {
            description: '',
            createdBy: '',
            manager: '',
            name: '',
        },
        onSubmit: async (values) => {
            try {
                const payload = {
                    description: values.description,
                    manager: values.manager,
                    createdBy: admin?._id,
                    name: values.name,
                }
                Object.keys(payload).forEach(key => {
                    if (payload[key] === '' || payload[key] === undefined || payload[key] === null) {
                        delete payload[key];
                    }
                });
                if (updateMode) {
                    const credentials = {
                        departmentId: selectedDeptId,
                        ...payload,
                    }
                    await dispatch(updateDepartment(credentials));
                    showSuccessToast('Department updated successfully');
                } else {
                    await dispatch(addDepartment(payload, departments));
                    showSuccessToast('Department added successfully');
                }

            } catch (error) {
                showErrorToast(error);
            } finally {
                setShowAddDepartmentModal(false);
                setUpdateMode(false);
                setSelectedDeptId(null);
                formik.resetForm();
            }

        },
        validationSchema: Yup.object().shape({
            name: Yup.string().required('Name is required'),
        }),

    })

    useEffect(() => {
        if (updateMode && selectedDeptId) {
            const deptToUpdate = departments?.departments?.find(dept => dept._id === selectedDeptId);

            if (deptToUpdate) {
                let managerId = '';
                if (deptToUpdate.manager) {
                    if (typeof deptToUpdate.manager === 'object') {
                        managerId = deptToUpdate.manager._id;
                    } else {
                        managerId = deptToUpdate.manager;
                    }
                }

                formik.setValues({
                    description: deptToUpdate.description || '',
                    createdBy: deptToUpdate.createdBy || '',
                    name: deptToUpdate.name || '',
                    manager: managerId,
                });

            }
        } else {
            formik.resetForm();
        }
    }, [updateMode, selectedDeptId]);


    const selectedManager = (() => {
        const managerFromUsers = users?.users?.find(user => user._id === formik.values.manager);

        if (managerFromUsers) {
            return managerFromUsers;
        }

        if (updateMode && selectedDeptId) {
            const deptToUpdate = departments?.departments?.find(dept => dept._id === selectedDeptId);
            if (deptToUpdate?.manager) {
                if (typeof deptToUpdate.manager === 'object') {
                    return deptToUpdate.manager;
                }
            }
        }

        return null;
    })();

    const handleCloseAddDepartmentModal = () => {
        setShowAddDepartmentModal(false);
        setSelectedDeptId(null);
        setUpdateMode(false);
        formik.resetForm();
    }

    const handleOpenAddDepartmentModal = () => {
        setShowAddDepartmentModal(true);
    }

    const handleManagerSelect = (userId) => {
        formik.setFieldValue('manager', userId);
        setShowDropdown(false);
        setSearchTerm('');
    };

    const handleClearManager = () => {
        formik.setFieldValue('manager', '');
    };

    const handleOpenUpdateModal = (deptId) => {
        setSelectedDeptId(deptId);
        setUpdateMode(true);
        setShowAddDepartmentModal(true);
    };

    const handleOpenDelModel = (deptId) => {
        setSelectedDeptId(deptId);
        setShowDelModel(true);
    }

    const handleCloseDelModel = () => {
        setShowDelModel(false);
        setSelectedDeptId(null);
    }

    const handleConfirmDel = async () => {
        try {
            await dispatch(deleteDepartment(selectedDeptId));
            showSuccessToast('Department deleted successfully');

        } catch (error) {
            showErrorToast(error);

        } finally {
            setShowDelModel(false);
            setSelectedDeptId(null);
        }
    }

    const handleShowMessageModal = (message) => {
        setShowMessageModal(true);
        setSelectedMessage(message);
    }


    return (
        <>
            <ManageDepartmentsScreen
                handleOpenAddDepartmentModal={handleOpenAddDepartmentModal}
                handleShowMessageModal={handleShowMessageModal}
                handleOpenUpdateModal={handleOpenUpdateModal}
                handleOpenDelModel={handleOpenDelModel}
                setCurrentPage={setCurrentPage}
                setUpdateMode={setUpdateMode}
                loader={departmentsLoader}
                departments={departments}
                currentPage={currentPage}
                department={department}
            />
            <AddDepartmentModal
                loader={departmentLoader || updateDepartmentLoader}
                handleCloseModal={handleCloseAddDepartmentModal}
                handleManagerSelect={handleManagerSelect}
                handleClearManager={handleClearManager}
                setFieldValue={formik.setFieldValue}
                showModal={showAddDepartmentModal}
                handleChange={formik.handleChange}
                handleSubmit={formik.handleSubmit}
                selectedManager={selectedManager}
                setShowDropdown={setShowDropdown}
                setSearchTerm={setSearchTerm}
                setUpdateMode={setUpdateMode}
                filteredUsers={users?.users}
                showDropdown={showDropdown}
                touched={formik.touched}
                searchTerm={searchTerm}
                updateMode={updateMode}
                values={formik.values}
                errors={formik.errors}

            />

            <DeleteDepartmentModal
                handleCloseModal={handleCloseDelModel}
                handleConfirm={handleConfirmDel}
                departmentData={selectedDeptId}
                loader={deleteDepartmentLoader}
                showModal={showDelModel}
            />
            <MessageModel
                setShowMessageModal={setShowMessageModal}
                showMessageModal={showMessageModal}
                selectedMessage={selectedMessage}
            />
        </>
    )
}

export default ManageDepartments