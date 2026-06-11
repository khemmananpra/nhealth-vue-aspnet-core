import { useHttp } from "@/services/http.service";
import { GetUserListReq, GetUserListRes, SignatrueReq, Users } from "@/services/model/user.model";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";

import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useUserService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getRoleOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Roles/Options/portal",
    });
  }

  // async function getAssetCategoryOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
  //   return await http.request({
  //     method: "get",
  //     url: "api/AssetCategory/Options"
  //   });
  // }

  async function getList(criteria: GetUserListReq): Promise<AxiosResponse<ServerPaginationRes<GetUserListRes>>> {
    return await http.request({
      method: "post",
      url: "api/UserSubAccount/List",
      data: criteria,
    });
  }

  async function getUser(): Promise<AxiosResponse<ServerResponse<Users>>> {
    return await http.request({
      method: "get",
      url: `api/UserSubAccount`,
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Users>>> {
    return await http.request({
      method: "get",
      url: `api/UserSubAccount/${id}`,
    });
  }

  async function create(payload: Users): Promise<AxiosResponse<ServerResponse<Users>>> {
    return await http.request({
      method: "post",
      url: "api/UserSubAccount",
      data: payload,
    });
  }

  async function update(payload: Users): Promise<AxiosResponse<ServerResponse<Users>>> {
    return await http.request({
      method: "put",
      url: "api/UserSubAccount",
      data: payload,
    });
  }

  async function updateSignatrue(payload: SignatrueReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/UserSubAccount/signatrue",
      data: payload,
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/UserSubAccount/${id}`,
    });
  }
  async function getUserSignature(): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/User/signature`,
    });
  }

  return {
    getRoleOption,
    getList,
    getUser,
    getById,
    deleteById,
    create,
    update,
    getUserSignature,
    updateSignatrue,
  };
};
