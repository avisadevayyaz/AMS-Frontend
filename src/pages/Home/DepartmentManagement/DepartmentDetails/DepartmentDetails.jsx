import DepartmentDetailsScreen from "../../../../components/screens/HomeScreens/DepartmentsScreens/DepartmentDetailsScreen/DepartmentDetailsScreen";
import React from "react";
// import { getDeparmentById } from "../../../../redux/Deparment/action";
import { useDispatch, useSelector } from "react-redux";
import {
  selectDepartmentDetail,
  selectDepartmentDetailLoader,
} from "../../../../selectors/selectors";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { getDeparmentById } from "../redux/action";

const DepartmentDetails = () => {
  const loaderDepartment = useSelector(selectDepartmentDetailLoader);
  const detail = useSelector(selectDepartmentDetail);
  const id = useParams()?.id;

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getDeparmentById(id));
  }, [id, dispatch]);

  return <DepartmentDetailsScreen detail={detail} loader={loaderDepartment} />;
};

export default DepartmentDetails;
