import { SIGN_IN, SIGN_UP } from "./ApiRoutes";
import { nonAuthData } from "./ApiService";
import type { AppDispatch } from "@/lib/store/store";
import {
  setLoading,
  setToken,
  clearToken,
  setRole,
  setError,
} from "@/lib/store/slices/authSlice";
import {
  checkStatusCodeSuccess,
  commonLabels,
  extractErrorMessage,
} from "@/components/constants/Common";
import { jwtDecode } from "jwt-decode";
import { routePath } from "@/components/constants/RoutePath";
import { getTranslationSync } from "@/i18n/i18n";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

interface JWTPayload {
  role: string;
}

interface LoginFormData {
  email: string;
  confirmPassword: string;
}

interface LoginParams {
  formData: LoginFormData;
  navigate: (path: string) => void;
}

interface RegisterFormData {
  name?: string;
  businessName?: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  selectedServices?: string[];
  selectedAreas?: string[];
}

interface RegisterParams {
  formData: RegisterFormData;
  navigate: (path: string) => void;
}

export const login = ({ formData, navigate }: LoginParams) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await nonAuthData.post(SIGN_IN, formData);
      const responseData = response.data;
      const message = responseData?.message;
      const tokenData = responseData?.data?.token;

      if (checkStatusCodeSuccess(responseData?.statusCode)) {
        const decoded = jwtDecode<JWTPayload>(tokenData);
        const userRole = decoded?.role;
        if (
          userRole === commonLabels.customerRole ||
          userRole === commonLabels.businessRole
        ) {
          dispatch(setToken(tokenData));
          dispatch(setRole(userRole));
          if (userRole === commonLabels.customerRole) {
            navigate(routePath.dashboard);
          } else {
            navigate(routePath.projects);
          }
        } else {
          dispatch(clearToken());
          dispatch(setError(t("logInPageConstants.adminAccessDenied")));
        }
      } else {
        dispatch(clearToken());
        dispatch(setError(message));
      }
    } catch (error) {
      dispatch(clearToken());
      dispatch(setError(extractErrorMessage(error)));
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const register = ({ formData, navigate }: RegisterParams) => {
  return async (dispatch: AppDispatch) => {
    dispatch(setLoading(true));
    try {
      const response = await nonAuthData.post(SIGN_UP, formData);
      const responseData = response.data;
      const message = responseData?.message;
      const tokenData = responseData?.data?.token;

      if (checkStatusCodeSuccess(responseData?.statusCode)) {
        const decoded = jwtDecode<JWTPayload>(tokenData);
        const userRole = decoded?.role;
        if (
          userRole === commonLabels.customerRole ||
          userRole === commonLabels.businessRole
        ) {
          dispatch(setToken(tokenData));
          dispatch(setRole(userRole));
          if (userRole === commonLabels.customerRole) {
            navigate(routePath.dashboard);
          } else {
            navigate(routePath.projects);
          }
        } else {
          dispatch(clearToken());
          dispatch(setError(t("logInPageConstants.adminAccessDenied")));
        }
      } else {
        dispatch(clearToken());
        dispatch(setError(message));
      }
    } catch (error) {
      dispatch(clearToken());
      dispatch(setError(extractErrorMessage(error)));
    } finally {
      dispatch(setLoading(false));
    }
  };
};
