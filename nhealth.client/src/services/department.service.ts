import { useHttp } from "@/services/http.service";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { Department, GetDepartmentListReq } from "@/services/model/department.model";
import { AxiosResponse } from "axios";


export const useDepartmentService = () => {
  const {http} = useHttp();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: 'get',
      url: 'api/Department/Options'
    })
  }

  async function getList(criteria: GetDepartmentListReq): Promise<AxiosResponse<ServerPaginationRes<Department>>> {
    return await http.request({
      method: 'post',
      url: 'api/Department/List',
      data: criteria,
    })
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Department>>> {
    return await http.request({
      method: 'get',
      url: `api/Department/${id}`,
    })
  }

  async function create(payload: Department): Promise<AxiosResponse<ServerResponse<Department>>> {
    return await http.request({
      method: 'post',
      url: 'api/Department',
      data: payload,
    })
  }

  async function update(payload: Department): Promise<AxiosResponse<ServerResponse<Department>>> {
    return await http.request({
      method: 'put',
      url: 'api/Department',
      data: payload,
    })
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<Department>>> {
    return await http.request({
      method: 'delete',
      url: `api/Department/${id}`,
    })
  }

  return {
    getOption,
    getList,
    getById,
    create,
    update,
    deleteById,
  }
}