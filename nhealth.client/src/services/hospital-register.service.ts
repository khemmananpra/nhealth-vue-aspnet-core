import { useHttp } from "@/services/http.service";
import { AxiosResponse } from "axios";
import { HospitalRegisterRes, NetworkGroupRes } from "@/services/model/hospital-register.model";
import { ServerResponse, ServerPaginationRes } from "@/services/model/common.model";

export const useHospitalRegisterService = () => {
  const { http } = useHttp();

  async function create(payload:any): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "/api/HospitalRegister",
      data: payload,
    });
  }

  async function getHospitalRegister(): Promise<AxiosResponse<ServerResponse<HospitalRegisterRes>>> {
    return await http.request({
      method: "get",
      url: "/api/HospitalRegister",
    });
  }

  async function confirm(payload: { token: string }): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "/api/HospitalRegister/Confirm",
      data: payload,
    });
  }

  async function resend(payload: { token: string }): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/HospitalRegister/Resend",
      data: payload,
    });
  }
 
  async function getNetworkGroupByUuid(id: string): Promise<AxiosResponse<ServerPaginationRes<NetworkGroupRes>>> {
    return await http.request({
      method: "get",
      url: `api/HospitalRegister/NetworkGroup/${id}`,
    });
  } 
  
  async function notificationDate(payload:any): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "/api/HospitalRegister/NotificationDate",
      data: payload, 
    });
  }
  
   async function mailExists(mail: string): Promise<AxiosResponse<ServerResponse<any>>> {
     return await http.request({
       method: "get",
       url: `/api/HospitalRegister/MailExists/${mail}`,
     });
   } 

  return {
    create,
    getHospitalRegister,
    confirm,
    resend, 
    getNetworkGroupByUuid,
    notificationDate,
    mailExists,
  };
};
