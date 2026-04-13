import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import DeductionScreen from "../../../../components/screens/HomeScreens/SalaryScrens/Deduction/DeductionScreen";
import { getAllDeduction } from "../redux/action";
import { selectdeduction } from "../../../../selectors/selectors";

const Deduction = () => {
  const dispatch = useDispatch();
  const deduction = useSelector(selectdeduction);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 10;

  useEffect(() => {
    dispatch(getAllDeduction({ page, limit }));
  }, [page]);

  const filteredData = deduction?.data?.filter((item) => {
    const name = item?.userId?.name?.toLowerCase();
    const email = item?.userId?.email?.toLowerCase();
    const searchText = search.toLowerCase();

    return name.includes(searchText) || email.includes(searchText);
  });

  return (
    <div>
      <DeductionScreen
        deductions={filteredData}
        loading={deduction?.loading}
        page={page}
        setPage={setPage}
       totalCount={Math.ceil((deduction?.pagination?.total || 0) / limit)}
        search={search}
        setSearch={setSearch}
      />
    </div>
  );
};

export default Deduction;
