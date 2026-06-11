import { AssetStatusInternalReq, AssetStatusInternal } from "@/services/model/asset-status-internal.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";

export const useAssetStatusInternalService = () => {
  const { http } = useHttp();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: `api/AssetStatusInternal/Options`
    });
  } 

  async function getList(criteria: AssetStatusInternalReq): Promise<AxiosResponse<ServerPaginationRes<AssetStatusInternal>>> {
    return await http.request({
      method: "post",
      url: "/api/AssetStatusInternal/List",
      data: criteria
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<AssetStatusInternal>>> {
    return await http.request({
      method: "get",
      url: `api/AssetStatusInternal/${id}`
    });
  }

  async function create(payload: AssetStatusInternal): Promise<AxiosResponse<ServerResponse<AssetStatusInternal>>> {
    return await http.request({
      method: "post",
      url: "api/AssetStatusInternal",
      data: payload
    });
  }

  async function update(payload: AssetStatusInternal): Promise<AxiosResponse<ServerResponse<AssetStatusInternal>>> {
    return await http.request({
      method: "put",
      url: "api/AssetStatusInternal",
      data: payload
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/AssetStatusInternal/${id}`
    });
  }


  return {
    getOption,
    getList,
    getById,
    create,
    update,
    deleteById
  };
};