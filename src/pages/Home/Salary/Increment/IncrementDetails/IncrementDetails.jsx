import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  selectincrementDetails,
  selectincrementDetailsLoader,
} from "../../../../../selectors/selectors";
import { getIncrementById } from "../../redux/action";
import IncrementDetailsScreen from "../../../../../components/screens/HomeScreens/SalaryScrens/IncrementScreen/incrementDetails/IncrementDetailsScreen";

import { getSpecificUser } from "../../../EmployeeManagement/redux/action";
import { selectUser } from "../../../../../selectors/selectors";

const IncrementDetails = () => {
  const dispatch = useDispatch();
  const loader = useSelector(selectincrementDetailsLoader);
  const Increment = useSelector(selectincrementDetails);
  const { id } = useParams();

  const user = JSON.parse(
    localStorage.getItem("admin") || sessionStorage.getItem("admin") || "{}"
  );

  const userDetails = useSelector(selectUser);

  useEffect(() => {
    if (id) {
      dispatch(getIncrementById(id));
    } else {
      const userId = user?._id || userDetails?.user?._id;

      if (userId) {
        dispatch(getIncrementById(userId));
      } else {
        console.warn("No User ID found in local storage.");
      }
    }
  }, [dispatch, id, user?._id, user?.id]);

  return <IncrementDetailsScreen Increment={Increment} loader={loader} />;
};

export default IncrementDetails;
