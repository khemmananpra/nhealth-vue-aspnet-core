import { useHttp } from "@/services/http.service";
import { ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";

export const useContractService = () => {
  const { http } = useHttp();

  async function getContractHospital(): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: "/api/Contract/hospital"
    });
  }

  return {
    getContractHospital
  };
};