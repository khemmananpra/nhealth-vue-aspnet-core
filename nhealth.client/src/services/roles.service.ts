import { useHttp } from "@/services/http.service";
import { Roles, Permissions } from "@/services/model/roles.model";
import { GetRolesListReq, GetRolesListRes } from "@/services/model/roles.model";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";

import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useRoleservice = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getRoleOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Roles/Options/portal",
    });
  }

  async function getList(criteria: GetRolesListReq): Promise<AxiosResponse<ServerPaginationRes<GetRolesListRes[]>>> {
    return await http.request({
      method: "post",
      url: "api/Roles/List",
      data: { ...criteria, system_name: "portal" },
    });
  }

  async function getUser(): Promise<AxiosResponse<ServerResponse<Roles>>> {
    return await http.request({
      method: "get",
      url: `api/Roles`,
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Roles>>> {
    return await http.request({
      method: "get",
      url: `api/Roles/${id}`,
    });
  }

  async function create(payload: Roles): Promise<AxiosResponse<ServerResponse<Roles>>> {
    return await http.request({
      method: "post",
      url: "api/Roles",
      data: { ...payload, system_name: "portal" },
    });
  }

  async function update(payload: Roles): Promise<AxiosResponse<ServerResponse<Roles>>> {
    return await http.request({
      method: "put",
      url: "api/Roles",
      data: { ...payload, system_name: "portal" },
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/Roles/${id}`,
    });
  }

  async function getPermisstions(): Promise<AxiosResponse<ServerResponse<Permissions[]>>> {
    return await http.request({
      method: "post",
      url: "api/Roles/ListPermission",
      data: { system_name: "portal" },
    });
  }

  async function getApprovalRoleRentOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Roles/Options/portal/Rent",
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
    getPermisstions,
    getApprovalRoleRentOption,
  };
};
