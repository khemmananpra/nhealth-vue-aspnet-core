import { GetVendorListReq, Vendor, VendorRequest, GetVendorRequestListReq, VendorRequestInsert } from "@/services/model/vendor.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";
import { useNotification } from "@/stores/notification.store";

export const useVendorService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Vendor/Options",
    });
  }

  async function getList(criteria: GetVendorListReq): Promise<AxiosResponse<ServerPaginationRes<Vendor>>> {
    return await http.request({
      method: "post",
      url: "/api/Vendor/list",
      data: criteria,
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Vendor>>> {
    return await http.request({
      method: "get",
      url: `api/Vendor/${id}`,
    });
  }

  async function create(payload: Vendor): Promise<AxiosResponse<ServerResponse<Vendor>>> {
    return await http.request({
      method: "post",
      url: "api/Vendor",
      data: payload,
    });
  }

  async function update(payload: Vendor): Promise<AxiosResponse<ServerResponse<Vendor>>> {
    return await http.request({
      method: "put",
      url: "api/Vendor",
      data: payload,
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/Vendor/${id}`,
    });
  }
  async function getVendorRequestList(payload: GetVendorRequestListReq): Promise<AxiosResponse<ServerPaginationRes<VendorRequest>>> {
    return await http.request({
      method: "post",
      url: "/api/Vendor/request/list",
      data: payload,
    });
  }

  async function createVendorRequest(payload: VendorRequestInsert): Promise<AxiosResponse<ServerResponse<VendorRequest>>> {
    return await http.request({
      method: "post",
      url: "api/Vendor/request",
      data: payload,
    });
  }
  async function downloadExcelReport(payload: GetVendorListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Vendor/export/portal`,
        data: payload,
      });
      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  return {
    getOption,
    getList,
    getById,
    create,
    update,
    deleteById,
    getVendorRequestList,
    createVendorRequest,
    downloadExcelReport,
  };
};
