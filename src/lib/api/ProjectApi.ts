import type { AppDispatch } from "@/lib/store/store";
import { setError, setLoading } from "../store/slices/authSlice";
import { nonAuthData } from "./ApiService";
import { LIST_OF_SERVICE } from "./ApiRoutes";
import {
  checkStatusCodeSuccess,
  extractErrorMessage,
} from "@/components/constants/Common";
import { setServices } from "../store/slices/projectSlice";

interface ListOfServiceData {
  type: string;
}

interface ListOfServiceParams {
  payload: ListOfServiceData;
}

export const ListOfService = ({ payload }: ListOfServiceParams) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await nonAuthData.post(LIST_OF_SERVICE, payload);
      const responseData = response.data;
      const message = responseData?.message;

      if (checkStatusCodeSuccess(responseData?.statusCode)) {
        dispatch(setServices(responseData.data));
      } else {
        dispatch(setError(message));
      }
    } catch (error) {
      dispatch(setError(extractErrorMessage(error)));
    } finally {
      dispatch(setLoading(false));
    }
  };
};
