import React, { useState } from "react";
import { useDebounce } from "use-debounce";
import SalaryScreenManage from "../../../../components/screens/HomeScreens/SalaryScrens/SalaryScreenManage/SalaryScreenManage";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDeleteHolidayDetailLoader,
  selectGetAllSalaryDetail,
  selectGetAllSalaryLoader,
} from "../../../../selectors/selectors";
import { useEffect } from "react";
import { getAllSalary } from "../redux/action";
import DeleteDepartmentModal from "../../../../components/screens/HomeScreens/DepartmentsScreens/ManageDepartmentsScreen/DeleteDepartmentModel";
import { deleteHoliday } from "../../Holidays/redux/action";

const ManageSalary = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDehId, setSelectedDehId] = useState(null);
  const [showdeletModel, setShowdeletModel] = useState(false);
  const [searchUsers, setSearchUsers] = useState("");
  const delholiLoader = useSelector(selectDeleteHolidayDetailLoader);
  const dispatch = useDispatch();
  const getloader = useSelector(selectGetAllSalaryLoader);
  const SalaryAll = useSelector(selectGetAllSalaryDetail);

  const [searchTermDebounced] = useDebounce(searchUsers, 300);
  const limit = 5;
  useEffect(() => {
    const credentials = {
      limit: limit,
      currentPage: currentPage,
      search: searchTermDebounced,
    };
    dispatch(getAllSalary(credentials));
  }, [searchTermDebounced, dispatch, currentPage]);

  const handleClearFilters = () => {
    setSearchUsers("");
  };

  const totalPages = Math.ceil(
    (SalaryAll?.data?.totalEmployees || 0) /
      (SalaryAll?.pagination?.limit || 10)
  );

  const paginationWithTotal = {
    ...(SalaryAll?.pagination || {}),
    totalPages,
  };

  const handleConfirmDel = async () => {
    try {
      await dispatch(deleteHoliday(selectedDehId));
      showSuccessToast("Salary deleted successfully");
    } catch (error) {
      showErrorToast(error);
    } finally {
      setShowdeletModel(false);
      setSelectedDehId(null);
    }
  };

  const HandelopenModel = (id) => {
    setSelectedDehId(id);
    setShowdeletModel(true);
  };
  const handleCloseDelModel = () => {
    setShowdeletModel(false);
    setSelectedDehId(null);
  };

  return (
    <>
      <SalaryScreenManage
        Salary={SalaryAll?.data}
        paginationSalary={paginationWithTotal}
        setSearchUsers={setSearchUsers}
        searchUsers={searchUsers}
        setCurrentPage={setCurrentPage}
        handleClearFilters={handleClearFilters}
        currentPage={currentPage}
        HandelopenModel={HandelopenModel}
        getloader={getloader}
      />
      <DeleteDepartmentModal
        handleCloseModal={handleCloseDelModel}
        handleConfirm={handleConfirmDel}
        departmentData={selectedDehId}
        showModal={showdeletModel}
        loader={delholiLoader}
      />
    </>
  );
};

export default ManageSalary;
