import { AxiosResponse } from "axios";
import { useHttp } from "./http.service";

export const useContractRenterService = () => {
  const { http } = useHttp();

  async function getLastContractRenter(): Promise<string> {
    return (
      await http.request({
        method: "get",
        url: `api/ContractRenter/last_update`,
      })
    ).data;
  }

  async function postContractRenter(params) {
    return await http.request({
      method: "post",
      url: "api/ContractRenter/accept",
      data: params,
    });
  }

  return {
    getLastContractRenter,
    postContractRenter,
  };
};
