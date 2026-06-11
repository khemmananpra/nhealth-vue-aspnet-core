import { useHttp } from "@/services/http.service";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { SubDepartments, GetSubDepartmentListReq, SubDepartmentsRequest  } from "@/services/model/sub-department.model";
import { AxiosResponse } from "axios";


export const useSubDepartmentService = () => {
  const {http} = useHttp();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: 'get',
      url: 'api/Department/sub-department/Options'
    })
  }

  async function getList(criteria: GetSubDepartmentListReq): Promise<AxiosResponse<ServerPaginationRes<SubDepartments>>> {
    return await http.request({
      method: 'post',
      url: 'api/Department/sub-department/List',
      data: criteria,
    })
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<SubDepartments>>> {
    return await http.request({
      method: 'get',
      url: `api/Department/sub-department/${id}`,
    })
  }

  async function create(payload: SubDepartmentsRequest): Promise<AxiosResponse<ServerResponse<SubDepartments>>> {
    return await http.request({
      method: 'post',
      url: 'api/Department/sub-department',
      data: payload,
    })
  }

  async function update(payload: SubDepartments): Promise<AxiosResponse<ServerResponse<SubDepartments>>> {
    return await http.request({
      method: 'put',
      url: 'api/Department/sub-department',
      data: payload,
    })
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<SubDepartments>>> {
    return await http.request({
      method: 'delete',
      url: `api/Department/sub-department/${id}`,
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