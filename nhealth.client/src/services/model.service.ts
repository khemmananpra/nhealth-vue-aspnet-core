import { useHttp } from "@/services/http.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { ModelResponse } from "@/services/model/models.model";
import { AxiosResponse } from "axios";


export const useModelService = () => {
  const {http} = useHttp();

  async function getModelOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: 'get',
      url: 'api/Models/Options',
    })
  }

  async function getModelWithId(id:number): Promise<AxiosResponse<ServerResponse<ModelResponse>>> {
    return await http.request({
      method: 'get',
      url: `api/Models/GetData/${id}`,
    })
  }

  return {
    getModelOption,
    getModelWithId,
  }
}