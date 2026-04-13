import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getDeductionById } from "../../redux/action";
import DeductionDetailsScreen from "../../../../../components/screens/HomeScreens/SalaryScrens/Deduction/DeductionDetails/DeductionDetailsScreen";
import { selectdeductionDetails, selectdeductionDetailsLoader } from "../../../../../selectors/selectors";

const DeductionDetails = () => {
  const dispatch = useDispatch();
  const loader = useSelector(selectdeductionDetailsLoader);
  const Deduction = useSelector(selectdeductionDetails);
  const { id  } = useParams();
 
  const userId = id;
  useEffect(() => {
    if (userId ) {
      dispatch(getDeductionById(userId));
    }
  }, [dispatch, userId ]);

  return (
    <DeductionDetailsScreen Deduction={Deduction} loader={loader} />
  );
};

export default DeductionDetails;
