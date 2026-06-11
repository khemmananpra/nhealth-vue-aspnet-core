import { useHttp } from "@/services/http.service";
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { GetReturnLessorDataReq, GetReturnRenterDataReq } from "@/services/model/return.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useReturnService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getReturnProductListForRenter(
    payload?: GetReturnRenterDataReq
  ): Promise<AxiosResponse<ServerPaginationRes<GetReturnRenterDataReq>>> {
    return await http.request({
      method: "post",
      url: "api/return/renter",
      data: payload,
    });
  }
  async function getReturnProductListForLessor(
    payload?: GetReturnLessorDataReq
  ): Promise<AxiosResponse<ServerPaginationRes<GetReturnLessorDataReq>>> {
    return await http.request({
      method: "post",
      url: "api/return/lessor",
      data: payload,
    });
  }

  async function getReturnByIdForLessor(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/return/lessor/${id}`,
    });
  }

  async function getReturnByIdForRenter(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/return/renter/${id}`,
    });
  }

  async function getLessorReturnSunmmary(): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/return/lessor/summary`,
    });
  }
  async function getRenterReturnSunmmary(): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/return/renter/summary`,
    });
  }
  async function downloadReportRenter(criteria: GetReturnRenterDataReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/return/download_report_renter`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function downloadReportLessor(criteria: GetReturnLessorDataReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/return/download_report_lessor`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function getOrderReturnForRenterGeneratePdfById(id: string): Promise<any> {
    try {
      const response = await http.request({
        method: "get",
        url: `api/return/renter/pdf/${id}`,
        responseType: "blob",
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  return {
    getReturnProductListForRenter,
    getReturnProductListForLessor,
    getReturnByIdForRenter,
    getReturnByIdForLessor,
    getLessorReturnSunmmary,
    getRenterReturnSunmmary,
    downloadReportRenter,
    downloadReportLessor,
    getOrderReturnForRenterGeneratePdfById,
  };
};
