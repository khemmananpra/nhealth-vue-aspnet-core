import { useHttp } from "@/services/http.service";
import {
  ChangePasswordReq,
  ForgotPasswordReq,
  LoginReq,
  LoginRes,
  ResetPasswordReq
} from "@/services/model/authorization.model";
import { AxiosResponse } from "axios";
import { ServerResponse } from "@/services/model/common.model";

export const useAuthorizeService = () => {
  const { http } = useHttp();

  async function login(payload: LoginReq): Promise<AxiosResponse<LoginRes>> {
    return await http.request({
      method: "post",
      url: "/api/Authorization/Login",
      data: payload
    });
  }

  async function changePassword(payload: ChangePasswordReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "/api/Authorization/ChangePasswordPortal",
      data: payload
    });
  }

  async function forgotPassword(payload: ForgotPasswordReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "/api/Authorization/forgotpasswordportal",
      data: payload
    });
  }

  async function resetPassword(payload: ResetPasswordReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/Authorization/resetpasswordportal",
      data: payload
    });
  }

  async function refreshToken(): Promise<AxiosResponse<LoginRes>> {
    return await http.request({
      method: 'post',
      url: '/api/authorization/refresh-token',
    })
  }

  async function verifyToken(payload: { token: string }): Promise<AxiosResponse<any>> {
    return await http.request({
      method: 'post',
      url: '/api/authorization/validate-token',
      data: payload
    })
  }

  async function resendTokenPortal(payload: { token: string }): Promise<AxiosResponse<any>> {
    return await http.request({
      method: 'post',
      url: '/api/authorization/resend-token-portal',
      data: payload
    })
  }

  return {
    login,
    changePassword,
    forgotPassword,
    resetPassword,
    refreshToken,
    verifyToken,
    resendTokenPortal
  };
};