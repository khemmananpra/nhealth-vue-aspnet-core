import { useHttp } from "@/services/http.service";
import { GetBusinessListReq, HospitalBoarding } from "@/services/model/business.model";
import { Option, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";


export const useBusinessUnitService = () => {
  const { http } = useHttp();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/BusinessUnits/Options"
    });
  }

  async function getHospitalOnBoardingPerBu(): Promise<AxiosResponse<ServerResponse<HospitalBoarding>>> {
    return await http.request({
      method: 'post',
      url: 'api/BusinessUnits/HospitalOnBoardingPerBu',
      data: {
        bu_name: undefined
      }
    })
  }

  async function getList(criteria: GetBusinessListReq): Promise<AxiosResponse<ServerResponse<HospitalBoarding>>> {
    return await http.request({
      method: 'post',
      url: 'api/BusinessUnits/List',
      data: criteria
    })
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<HospitalBoarding>>> {
    return await http.request({
      method: 'get',
      url: `api/BusinessUnits/${id}`
    })
  }

  async function create(payload: HospitalBoarding): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: 'api/BusinessUnits',
      data: payload,
    })
  }

  async function update(payload: HospitalBoarding): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: 'api/BusinessUnits',
      data: payload,
    })
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: 'delete',
      url: `api/BusinessUnits/${id}`
    })
  }

  return {
    getOption,
    getHospitalOnBoardingPerBu,
    getList,
    getById,
    create,
    update,
    deleteById
  };
};