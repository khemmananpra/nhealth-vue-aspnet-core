import { useHttp } from "@/services/http.service";
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { GetOrderLessorReq, GetOrderLessorRes, OrderHistory, OrderCancelReq, OrderRenterHistory } from "@/services/model/order.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useOrderService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();
  async function getOrderListForRenter(payload?: GetOrderLessorReq): Promise<AxiosResponse<ServerPaginationRes<GetOrderLessorRes>>> {
    return await http.request({
      method: "post",
      url: "api/Order/renter",
      data: payload,
    });
  }
  async function getOrderByIdForRenter(id: string): Promise<AxiosResponse<ServerResponse<OrderRenterHistory>>> {
    return await http.request({
      method: "get",
      url: `api/Order/renter/${id}`,
    });
  }

  async function getOrderListForLessor(payload?: GetOrderLessorReq): Promise<AxiosResponse<ServerPaginationRes<GetOrderLessorRes>>> {
    return await http.request({
      method: "post",
      url: "api/Order/lessor",
      data: payload,
    });
  }

  async function getOrderByIdForLessor(id: string): Promise<AxiosResponse<ServerResponse<OrderHistory>>> {
    return await http.request({
      method: "get",
      url: `api/Order/lessor/${id}`,
    });
  }
  async function downloadReportRenter(criteria: GetOrderLessorReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Order/download_report_renter`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function downloadReportLessor(criteria: GetOrderLessorReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Order/download_report_lessor`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function canCelOrder(payload: OrderCancelReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/Order/CancelOrder",
      data: payload,
    });
  }

  async function getOrderForLessorGeneratePdfById(id: string): Promise<any> {
    try {
      const response = await http.request({
        method: "get",
        url: `api/Order/lessor/pdf/${id}`,
        responseType: "blob",
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  return {
    getOrderListForRenter,
    getOrderByIdForRenter,
    getOrderListForLessor,
    getOrderByIdForLessor,
    downloadReportRenter,
    downloadReportLessor,
    canCelOrder,
    getOrderForLessorGeneratePdfById,
  };
};
