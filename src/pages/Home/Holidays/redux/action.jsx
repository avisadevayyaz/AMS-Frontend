import {
  GET_SPECIFICE_HOLIDAY,
  GET_HOLIDAY_DETAILS,
  CREATE_HOLIDAY,
  DELETE_HOLIDAY,
  UPDATE_HOLIDAY,
  GET_MONTHLY_HOLIDAYS,
} from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { handleError } from "../../../../utils/handleError";
import { getApi, postApi } from "../../../../utils/api_methods";

export const getAllHoliday = (credentials) => async (dispatch) => {
  console.log("getAllHoliday", getAllHoliday);
  dispatch(request({ type: "GET_ALL_HOLIDAY_REQUEST" }));
  try {
    const holidaydata = await postApi({
      credentials,
      url: GET_HOLIDAY_DETAILS,
    });

    dispatch(
      success({ type: "GET_ALL_HOLIDAY_SUCCESS", success: holidaydata })
    );
  } catch (error) {
    dispatch(
      failure({ type: "GET_ALL_HOLIDAY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const CreateHoliday = (credentials) => async (dispatch) => {
  dispatch(request({ type: "CREATE_HOLIDAY_REQUEST" }));
  try {
    const holidaycreat = await postApi({
      credentials,
      url: CREATE_HOLIDAY,
    });

    dispatch(
      success({ type: "CREATE_HOLIDAY_SUCCESS", success: holidaycreat })
    );
  } catch (error) {
    dispatch(
      failure({ type: "CREATE_HOLIDAY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const deleteHoliday = (credentials) => async (dispatch) => {
  dispatch(request({ type: "DELETE_HOLIDAY_REQUEST" }));
  try {
    const deleteholiday = await getApi({
      credentials,
      url: `${DELETE_HOLIDAY}/${credentials}`,
    });

    dispatch(
      success({ type: "DELETE_HOLIDAY_SUCCESS", success: deleteholiday })
    );
  } catch (error) {
    dispatch(
      failure({ type: "DELETE_HOLIDAY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const UpdateHoliday = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_HOLIDAY_REQUEST" }));
  try {
    const holidayUpdate = await postApi({
      credentials,
      url: UPDATE_HOLIDAY,
    });

    dispatch(
      success({ type: "UPDATE_HOLIDAY_SUCCESS", success: holidayUpdate })
    );
  } catch (error) {
    dispatch(
      failure({ type: "UPDATE_HOLIDAY_FAILURE", error: handleError(error) })
    );
    throw handleError(error);
  }
};

export const getSpecificHoliday = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_SPECIFIC_HOLIDAY_REQUEST" }));
  try {
    const holiday = await getApi({
      credentials,
      url: `${GET_SPECIFICE_HOLIDAY}/${credentials}`,
    });

    dispatch(
      success({ type: "GET_SPECIFIC_HOLIDAY_SUCCESS", success: holiday })
    );
  } catch (error) {
    dispatch(
      failure({
        type: "GET_SPECIFIC_HOLIDAY_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};

export const getMonthlyHolidays = (credentials) => async (dispatch) => {
  dispatch(request({ type: "GET_MONTHLY_HOLIDAYS_REQUEST" }));
  try {

    const monthlyHoliday = await postApi({
      credentials,
      url: GET_MONTHLY_HOLIDAYS,
    })

    dispatch(success({ type: "GET_MONTHLY_HOLIDAYS_SUCCESS", success: monthlyHoliday }))
  } catch (error) {
    dispatch(failure({ type: "GET_MONTHLY_HOLIDAYS_FAILURE", error: handleError(error) }))
    throw handleError(error);

  }
}
