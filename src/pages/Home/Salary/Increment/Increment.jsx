import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import IncrementScreen from "../../../../components/screens/HomeScreens/SalaryScrens/IncrementScreen/IncrementScreen";
import IncrementSalaryModal from "../../../../components/screens/HomeScreens/SalaryScrens/IncrementScreen/IncrementModel";

import {
  selectIncrement,
  selectIncrementLoader,
  selectUsers,
} from "../../../../selectors/selectors";

import { getAllUsers } from "../../EmployeeManagement/redux/action";
import { createIncrementSalary, getAllIncrement } from "../redux/action";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";

const Increment = () => {
  const dispatch = useDispatch();

  const users = useSelector(selectUsers);
  const increment = useSelector(selectIncrement);
  const loading = useSelector(selectIncrementLoader);

  const [showModal, setShowModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const [page, setPage] = useState(1);
  const limit = 10;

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
    fetchIncrements();
  }, [page]);

  const fetchIncrements = () => {
    dispatch(
      getAllIncrement({
        page,
        limit,
      })
    );
  };

  const openIncrementModal = (employeeId = null) => {
    setSelectedEmployeeId(employeeId);
    setShowModal(true);
  };

 
 const handleIncrement = async ({ salaryId, percentage,effectiveMonth,effectiveYear }) => {
    if (!salaryId) {
      alert("Error: No salary ID available for selected user");
      return;
    }

    const payload = {
      salaryId,
      percentage,
      effectiveMonth,
      effectiveYear
    };

   try {
    await dispatch(createIncrementSalary(payload));

    showSuccessToast("Salary increment applied successfully");
    fetchIncrements();
  } catch (error) {
    showErrorToast(
      error?.message || "Failed to apply salary increment"
    );
  } finally {
    setShowModal(false);
    setSelectedEmployeeId(null);
  }
};
  return (
    <>
      <IncrementScreen
        users={users?.users || []}
        increments={increment?.data || []}
        loading={loading}
        openIncrementModal={openIncrementModal}
        page={page}
        setPage={setPage}
        totalCount={Math.ceil(
          increment?.pagination?.total / (increment?.pagination?.limit || 1)
        )}
      />

      <IncrementSalaryModal
        showModal={showModal}
        handleCloseModal={() => setShowModal(false)}
        handleSubmit={handleIncrement}
        users={users?.users || []}
        increments={increment?.data || []}
        loader={loading}
      />
    </>
  );
};

export default Increment;
