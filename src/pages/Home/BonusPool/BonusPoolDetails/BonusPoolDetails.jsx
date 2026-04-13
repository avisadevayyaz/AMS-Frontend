import BonusPoolDetailsScreen from "../../../../components/screens/HomeScreens/BonusPoolScreen/BonusPoolDetailsScreen/BonusPoolDetailsScreen";
import {
  selectGetUserBonusPool,
  selectGetUserBonusPoolLoader,
} from "../../../../selectors/selectors";
import { getUserBonusPool } from "../redux/action";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect } from "react";
import { getSpecificUser } from "../../EmployeeManagement/redux/action";
import { selectUser } from "../../../../selectors/selectors";

const BonusPoolDetails = () => {
  const loader = useSelector(selectGetUserBonusPoolLoader);
  const userBonusPool = useSelector(selectGetUserBonusPool);
  const dispatch = useDispatch();
  const { id } = useParams();

  const user = JSON.parse(
    localStorage.getItem("admin") || sessionStorage.getItem("admin") || "{}"
  );
  const userDetails = useSelector(selectUser);

  useEffect(() => {
    if (id) {
      dispatch(getUserBonusPool(id));
    } else if (user?._id || user?.id) {
      const userId = user._id || user.id;
      dispatch(getSpecificUser(userId));
    }
  }, [dispatch, id, user?._id, user?.id]);

  useEffect(() => {
    if (!id && userDetails?.user) {
      const targetId =
        userDetails.user._id ||
        userDetails.user.id ||
        userDetails.user.salaryId ||
        userDetails.user.salary?._id;

      if (targetId) {
        console.log("Found ID for Bonus Pool:", targetId);
        dispatch(getUserBonusPool(targetId));
      } else {
        console.warn(
          "No suitable ID found for user bonus details:",
          userDetails.user
        );
      }
    }
  }, [dispatch, id, userDetails]);

  return (
    <BonusPoolDetailsScreen
      bonusPercentage={userBonusPool?.percentages}
      userBonusPool={userBonusPool?.data}
      loader={loader}
    />
  );
};

export default BonusPoolDetails;
