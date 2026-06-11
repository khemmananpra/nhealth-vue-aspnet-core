import { GetBuildingListReq, Building } from "@/services/model/building.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";

export const useBuildingService = () => {
  const { http } = useHttp();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Building/Options"
    });
  }

  async function getList(criteria: GetBuildingListReq): Promise<AxiosResponse<ServerPaginationRes<Building>>> {
    return await http.request({
      method: "post",
      url: "/api/Building/List",
      data: criteria
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Building>>> {
    return await http.request({
      method: "get",
      url: `api/Building/${id}`
    });
  }

  async function create(payload: Building): Promise<AxiosResponse<ServerResponse<Building>>> {
    return await http.request({
      method: "post",
      url: "api/Building",
      data: payload
    });
  }

  async function update(payload: Building): Promise<AxiosResponse<ServerResponse<Building>>> {
    return await http.request({
      method: "put",
      url: "api/Building",
      data: payload
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/Building/${id}`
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