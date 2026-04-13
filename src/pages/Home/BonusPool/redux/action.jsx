import { GENERATE_BONUS_POOL, GET_ALL_BONUS_POOL, GET_BONUS_POOL_HISTORY, GET_BONUS_POOL_HISTORY_DETAILS, GET_USER_BONUS_POOL, UPDATE_BONUS_POOL_STATUS } from "../../../../routes/routes";
import { failure, request, success } from "../../../../redux/builder";
import { getApi, postApi } from "../../../../utils/api_methods";
import { handleError } from "../../../../utils/handleError";


export const getAllUserBonusPool = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GET_ALL_BONUS_POOL_REQUEST" }));
    try {
        const getAllBonusPool = await postApi({ credentials, url: `${GET_ALL_BONUS_POOL}` });

        dispatch(success({ type: "GET_ALL_BONUS_POOL_SUCCESS", success: getAllBonusPool }));
    } catch (error) {
        dispatch(
            failure({ type: "GET_ALL_BONUS_POOL_FAILURE", error: handleError(error) })
        );
        throw handleError(error);
    }
};

export const getUserBonusPool = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GET_USER_BONUS_POOL_REQUEST" }));
    try {
        const userBonusPool = await getApi({ credentials, url: `${GET_USER_BONUS_POOL}?userId=${credentials}` });

        dispatch(success({ type: "GET_USER_BONUS_POOL_SUCCESS", success: userBonusPool }));
    } catch (error) {
        console.log("error in action...", error)
        dispatch(
            failure({ type: "GET_USER_BONUS_POOL_FAILURE", error: handleError(error) })
        );
        throw handleError(error);
    }
};

export const generateBonusPool = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GENERATE_BONUS_POOL_REQUEST" }));
    try {
        const generateBonusPool = await postApi({ credentials, url: `${GENERATE_BONUS_POOL}` });

        dispatch(success({ type: "GENERATE_BONUS_POOL_SUCCESS", success: generateBonusPool }));
    } catch (error) {
        dispatch(
            failure({ type: "GENERATE_BONUS_POOL_FAILURE", error: handleError(error) })
        );
        throw handleError(error);
    }
};

export const getAllBonusPoolHistory = (credentials) => async (dispatch) => {
    dispatch(request({ type: "GET_BONUS_POOL_HISTORY_REQUEST" }));
    try {
        const getBonusPoolHistory = await postApi({ credentials, url: `${GET_BONUS_POOL_HISTORY}` });

        dispatch(success({ type: "GET_BONUS_POOL_HISTORY_SUCCESS", success: getBonusPoolHistory}));
    } catch (error) {
        dispatch(
            failure({ type: "GET_BONUS_POOL_HISTORY_FAILURE", error: handleError(error) })
        );
        throw handleError(error);
    }
};


export const updateBonusPoolStatus = (credentials) => async (dispatch) => {
  dispatch(request({ type: "UPDATE_BONUS_POOL_STATUS_REQUEST" }));
  try {
    const updateBonusPool = await postApi({
      credentials,
      url: `${UPDATE_BONUS_POOL_STATUS}`,
    });

    dispatch(
      success({
        type: "UPDATE_BONUS_POOL_STATUS_SUCCESS",
        success: updateBonusPool,
      })
    );

    return updateBonusPool; 
  } catch (error) {
    dispatch(
      failure({
        type: "UPDATE_BONUS_POOL_STATUS_FAILURE",
        error: handleError(error),
      })
    );
    throw handleError(error);
  }
};


export const getUserBonusPoolHistoryDetails =
  ({ userId, poolBonusId }) =>
  async (dispatch) => {
    dispatch(
      request({ type: "GET_BONUS_POOL_HISTORY_DETAILS_REQUEST" })
    );

    try {
      const bonusPoolHistoryDetail = await getApi({
        url: `${GET_BONUS_POOL_HISTORY_DETAILS}?userId=${userId}&poolBonusId=${poolBonusId}`,
      });

      dispatch(
        success({
          type: "GET_BONUS_POOL_HISTORY_DETAILS_SUCCESS",
          success: bonusPoolHistoryDetail,
        })
      );
    } catch (error) {
      console.log("error in action...", error);
      dispatch(
        failure({
          type: "GET_BONUS_POOL_HISTORY_DETAILS_FAILURE",
          error: handleError(error),
        })
      );
      throw handleError(error);
    }
  };
