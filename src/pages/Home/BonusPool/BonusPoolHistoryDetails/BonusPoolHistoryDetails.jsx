import BonusPoolDetailsScreen from "../../../../components/screens/HomeScreens/BonusPoolScreen/BonusPoolDetailsScreen/BonusPoolDetailsScreen";
import {
  selectBonusPoolHistoryDetail,
  selectBonusPoolHistoryDetailLoader,
  selectUser,
} from "../../../../selectors/selectors";
import { getUserBonusPoolHistoryDetails } from "../redux/action";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect } from "react";
import { getSpecificUser } from "../../EmployeeManagement/redux/action";

const BonusPoolHistoryDetails = () => {
  const dispatch = useDispatch();

  const loader = useSelector(selectBonusPoolHistoryDetailLoader);
  const userBonusPool = useSelector(selectBonusPoolHistoryDetail);
  const userDetails = useSelector(selectUser);

  const { userId, poolBonusId } = useParams();

  const user = JSON.parse(
    localStorage.getItem("admin") ||
      sessionStorage.getItem("admin") ||
      "{}"
  );

  useEffect(() => {
    if (userId && poolBonusId) {
      dispatch(
        getUserBonusPoolHistoryDetails({
          userId,
          poolBonusId,
        })
      );
    }
  }, [dispatch, userId, poolBonusId]);

  useEffect(() => {
    if (!userId && (user?._id || user?.id)) {
      dispatch(getSpecificUser(user._id || user.id));
    }
  }, [dispatch, userId, user?._id, user?.id]);

  useEffect(() => {
    if (!userId && userDetails?.user) {
      const targetUserId =
        userDetails.user._id || userDetails.user.id;

      if (targetUserId) {
        dispatch(
          getUserBonusPoolHistoryDetails({
            userId: targetUserId,
            poolBonusId: poolBonusId
          })
        );
      }
    }
  }, [dispatch, userId, userDetails]);

  return (
    <BonusPoolDetailsScreen
      bonusPercentage={userBonusPool?.percentages}
      userBonusPool={userBonusPool?.data}
      loader={loader}
    />
  );
};

export default BonusPoolHistoryDetails;
