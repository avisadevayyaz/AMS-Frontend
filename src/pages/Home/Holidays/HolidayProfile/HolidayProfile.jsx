import React from "react";
import Holidayprofilescreen from "../../../../components/screens/HomeScreens/HolidaysScreen/HolidayProfileScreen/Holidayprofilescreen";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
// import { getSpecificHoliday } from "../../../../redux/Holiday/action";
import {
  selectSpecificHolidayDetail,
  selectSpecificHolidayDetailLoader,
} from "../../../../selectors/selectors";
import { useEffect } from "react";
import { getSpecificHoliday } from "../redux/action";

const HolidayProfile = () => {
  const HolidayLoader = useSelector(selectSpecificHolidayDetailLoader);
  const Holidaydetail = useSelector(selectSpecificHolidayDetail);
  const dispatch = useDispatch();
  const { id } = useParams();
  console.log(id);

  useEffect(() => {
    HolidayProfile;
    dispatch(getSpecificHoliday(id));
  }, []);
  return (
    <Holidayprofilescreen
      HolidayLoader={HolidayLoader}
      Holidaydetail={Holidaydetail}
    />
  );
};

export default HolidayProfile;
