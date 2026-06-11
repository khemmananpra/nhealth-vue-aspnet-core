import { ToolingCriterial, ToolingListResponse, Tooling, CalibrationListRequest, CalibrationListResponse } from "@/services/model/tooling.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";

export const useToolingService = () => {
  const { http } = useHttp();

  async function getList(criteria: ToolingCriterial): Promise<AxiosResponse<ServerPaginationRes<ToolingListResponse>>> {
    return await http.request({
      method: "post",
      url: "/api/tooling/list",
      data: criteria
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Tooling>>> {
    return await http.request({
      method: "get",
      url: `api/tooling/${id}`
    });
  }

  async function create(payload: Tooling): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/tooling",
      data: payload
    });
  }

  async function update(payload: Tooling): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/tooling",
      data: payload
    });
  }

  async function uploadCert(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/tooling/cert/upload-file", formData);
  }

  async function searchCalibration(criteria: CalibrationListRequest): Promise<AxiosResponse<ServerPaginationRes<CalibrationListResponse>>> {
    return await http.request({
      method: "post",
      url: "/api/tooling/calibrated/search",
      data: criteria
    });
  }

  // async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
  //   return await http.request({
  //     method: "delete",
  //     url: `api/tooling/${id}`
  //   });
  // }


  return {
    getList,
    getById,
    create,
    update,
    searchCalibration,
    uploadCert,
    // deleteById
  };
};