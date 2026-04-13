import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDebounce } from "use-debounce";

import {
  getAllBonusPoolHistory,
  updateBonusPoolStatus,
} from "../redux/action";

import {
  selectGetBonusPoolHistory,
  selectGetBonusPoolHistoryLoader,
  selectUpdateBonusPoolLoader,
} from "../../../../selectors/selectors";

import BonusPoolHistoryScreen from "../../../../components/screens/HomeScreens/BonusPoolScreen/BonusPoolHistoryScreen/BonusPoolHistoryScreen";
import UpdateStatusModal from "../../../../components/screens/HomeScreens/PayrollScreen/UpdateStatusModel";
import { showErrorToast, showSuccessToast } from "../../../../utils/toastUtils";



const BonusPoolHistory = () => {
  const dispatch = useDispatch();

  const loader = useSelector(selectGetBonusPoolHistoryLoader);
  const bonusPoolHistory = useSelector(selectGetBonusPoolHistory);
  const updateLoader = useSelector(selectUpdateBonusPoolLoader);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const limit = 10;

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedPoolId, setSelectedPoolId] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("pending");

  useEffect(() => {
    dispatch(
      getAllBonusPoolHistory({
        page: currentPage,
        limit,
        search: debouncedSearchTerm,
      })
    );
  }, [dispatch, currentPage, debouncedSearchTerm]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  const handleOpenStatusModal = (poolBonusId, status) => {
    setSelectedPoolId(poolBonusId);
    setCurrentStatus(status);
    setShowStatusModal(true);
  };

  const handleUpdateBonusPoolStatus = async (poolBonusId, action) => {
  const payload = { poolBonusId, action };

  try {
    const res = await dispatch(updateBonusPoolStatus(payload));

    if (res?.success) {
      showSuccessToast("Bonus pool status updated successfully!");
    } else {
      showErrorToast(res?.message || "Update failed");
    }

    dispatch(
      getAllBonusPoolHistory({
        page: currentPage,
        limit,
        search: debouncedSearchTerm,
      })
    );
  } catch (error) {
    showErrorToast("Something went wrong!");
  } finally {
    setShowStatusModal(false);
  }
};


  return (
    <>
      <BonusPoolHistoryScreen
        loader={loader}
        data={bonusPoolHistory}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        limit={limit}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleClearFilters={handleClearFilters}
        handleOpenStatusModal={handleOpenStatusModal} 
      />

      <UpdateStatusModal
        show={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onConfirm={handleUpdateBonusPoolStatus}
        entityId={selectedPoolId}
        initialStatus={currentStatus}
        loader={updateLoader}
        title="Update Bonus Pool Status"
      />
    </>
  );
};

export default BonusPoolHistory;
