import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import ManagePayrollScreen from "../../../components/screens/HomeScreens/PayrollScreen/ManagePayrollScreen";

import {
  selectAdmin,
  selectUsers,
  selectPayrollList,
  selectPayrollListLoader,
  selectPayrollLoader,
  selectPayrollUpdateLoader,
} from "../../../selectors/selectors";

import {
  generatePayroll,
  getAllPayrolls,
  updatePayroll,
  deletePayroll,
} from "./redux/action";

import AddPayrollModal from "../../../components/screens/HomeScreens/PayrollScreen/PyrollModel";
import { getAllUsers } from "../EmployeeManagement/redux/action";
import ConfirmModel from "../../../components/common/ConfirmModel/ConfirmModel";
import UpdateStatusModal from "../../../components/screens/HomeScreens/PayrollScreen/UpdateStatusModel";
import { showErrorToast, showSuccessToast } from "../../../utils/toastUtils";

const ManagePayroll = () => {
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const limit = 10;

  const [filters, setFilters] = useState({
    month: "",
    year: "",
    status: "",
  });

  const [showAddPayrollModal, setShowAddPayrollModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState(null);

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedUpdatePayroll, setSelectedUpdatePayroll] = useState(null);

  const payrollList = useSelector(selectPayrollList);
  const listLoader = useSelector(selectPayrollListLoader);
  const generateLoader = useSelector(selectPayrollLoader);
  const users = useSelector(selectUsers);
  const admin = useSelector(selectAdmin);
  const updateLoader = useSelector(selectPayrollUpdateLoader);

  useEffect(() => {
    dispatch(
      getAllUsers({
        search: "",
        currentPage: 1,
        limit: 100,
      })
    );
  }, [dispatch]);

  useEffect(() => {
    fetchPayrolls();
  }, [page, filters]);

  const fetchPayrolls = () => {
    dispatch(
      getAllPayrolls({
        page,
        limit,
        month: filters.month || undefined,
        year: filters.year || undefined,
        status: filters.status || undefined,
      })
    );
  };

  const handleGeneratePayroll = async (values) => {
    const payload = {
      userId: admin?._id,
      employeeId: values.employee,
      month: values.month,
      year: values.year,
      grossSalary:values.grossSalary,
    };

    try {
      const res = await dispatch(generatePayroll(payload));
      console.log("res", res);

      if (res?.success === true) {
        showSuccessToast("Payroll generated successfully!");
      } else {
        showErrorToast(res?.message );
      }

      fetchPayrolls();
    } catch (error) {
      showErrorToast("Something went wrong!");
    } finally {
      setShowAddPayrollModal(false);
    }
  };

  const openUpdateModal = (payrollId) => {
    setSelectedUpdatePayroll(payrollId);
    setShowUpdateModal(true);
  };

  const handleUpdatePayroll = async (payrollId, action) => {
    const payload = { payrollId, action };

    try {
      const res = await dispatch(updatePayroll(payload));

      if (res?.success) {
        showSuccessToast("Payroll updated successfully!");
      } else {
        showErrorToast(res?.message );
      }

      fetchPayrolls();
    } catch (error) {
      showErrorToast("Something went wrong!");
    } finally {
      setShowUpdateModal(false);
    }
  };

  const openDeleteModal = (payrollId) => {
    setSelectedPayroll(payrollId);
    setShowDeleteModal(true);
  };

  const handleDeletePayroll = async () => {
    try {
      const res = await dispatch(deletePayroll(selectedPayroll));

      if (res?.success) {
        showSuccessToast("Payroll deleted successfully!");
      } else {
        showErrorToast(res?.message );
      }

      fetchPayrolls();
    } catch (error) {
      showErrorToast("Something went wrong!");
    } finally {
      setShowDeleteModal(false);
    }
  };

  return (
    <>
      <ManagePayrollScreen
        payrollList={payrollList}
        listLoader={listLoader}
        generateLoader={generateLoader}
        page={page}
        setPage={setPage}
        filters={filters}
        setFilters={setFilters}
        onGenerate={handleGeneratePayroll}
        onUpdate={openUpdateModal}
        onDelete={openDeleteModal}
        showAddPayrollModal={showAddPayrollModal}
        setShowAddPayrollModal={setShowAddPayrollModal}
      />

      <AddPayrollModal
        showModal={showAddPayrollModal}
        handleCloseModal={() => setShowAddPayrollModal(false)}
        handleSubmit={handleGeneratePayroll}
        employees={users?.users || []}
        loader={generateLoader}
      />

      <ConfirmModel
        showModal={showDeleteModal}
        handleCloseModal={() => setShowDeleteModal(false)}
        handleConfirm={handleDeletePayroll}
        delObject={selectedPayroll}
        loader={generateLoader}
      />

      <UpdateStatusModal
        show={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
        onConfirm={handleUpdatePayroll}
        entityId={selectedUpdatePayroll}
        loader={updateLoader}
      />
    </>
  );
};

export default ManagePayroll;
