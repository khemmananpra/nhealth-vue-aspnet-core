import { useHttp } from "@/services/http.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";

export const useBrandService = () => {
  const { http } = useHttp();

  async function getBrandOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Brands/Options",
    });
  }

  async function getBrandList(criteria): Promise<AxiosResponse> {
    return (
      await http.request({
        method: "post",
        url: "api/Brands/list_brand",
        data: criteria,
      })
    ).data;
  }

  return {
    getBrandOption,
    getBrandList,
  };
};
