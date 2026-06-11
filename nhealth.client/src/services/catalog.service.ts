import { ServerPaginationRes, ServerResponse } from "./model/common.model";
import { useHttp } from "./http.service";
import { AxiosResponse } from "axios";
import { CatalogResponse } from "@/services/model/catalog.model";
export const useCatalogService = () => {
  const { http } = useHttp();

  async function searchCatalog(params): Promise<ServerPaginationRes<any>> {
    return (
      await http.request({
        method: "post",
        url: "api/Catalog/search",
        data: params,
      })
    ).data;
  }

  async function searchCatalogItem(params): Promise<ServerPaginationRes<any>> {
    return (
      await http.request({
        method: "get",
        url: `api/Catalog/item/${params}`,
      })
    ).data;
  }
  async function getCategoryList(payload): Promise<AxiosResponse<ServerResponse<CatalogResponse>>> {
    return (
      await http.request({
        method: "post",
        url: "api/Catalog/list_category",
        data: payload,
      })
    ).data;
  }

  async function getBrandList(criteria): Promise<AxiosResponse<ServerResponse<CatalogResponse>>> {
    return (
      await http.request({
        method: "post",
        url: "api/Catalog/list_brand",
        data: criteria,
      })
    ).data;
  }

  async function getNetworkGroupList(criteria): Promise<AxiosResponse<ServerResponse<CatalogResponse>>> {
    return (
      await http.request({
        method: "post",
        url: "api/Catalog/list_network_group",
        data: criteria,
      })
    ).data;
  }
  return {
    searchCatalog,
    searchCatalogItem,
    getCategoryList,
    getBrandList,
    getNetworkGroupList,
  };
};
