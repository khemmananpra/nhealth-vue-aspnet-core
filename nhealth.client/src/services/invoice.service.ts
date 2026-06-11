import { useHttp } from "@/services/http.service";
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { GetListForLessorReq, GetInvoiceForLessorRes, SendInvoiceReq } from "@/services/model/invoice.model";
import { AxiosResponse } from "axios";

export const useInvoiceService = () => {
  const { http } = useHttp();

  async function getLessorList(criteria: GetListForLessorReq): Promise<AxiosResponse<ServerPaginationRes<GetInvoiceForLessorRes>>> {
    return await http.request({
      method: "post",
      url: "/api/Invoice/lessor/search",
      data: criteria,
    });
  }

  async function sendInvoiceLessor(payload: SendInvoiceReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Invoice/lessor/send_invoice",
      data: payload,
    });
  }
  async function getRenterList(criteria: GetListForLessorReq): Promise<AxiosResponse<ServerPaginationRes<GetInvoiceForLessorRes>>> {
    return await http.request({
      method: "post",
      url: "/api/Invoice/renter/search",
      data: criteria,
    });
  }

  async function sendRenterLessor(payload: SendInvoiceReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Invoice/renter/send_invoice",
      data: payload,
    });
  }

  return {
    getLessorList,
    sendInvoiceLessor,
    getRenterList,
    sendRenterLessor,
  };
};
