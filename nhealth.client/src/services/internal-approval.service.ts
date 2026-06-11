import {
  InternalApprovalSearchRes,
  InternalApprovalSearchReq,
  InternalApproval,
  InternalApprovalReq,
  RentApprovalRes,
  RentApprovalSearchReq,
  ApprovalRentApproveReq,
  ApprovalRentRejectReq,
  ApproveRentRes,
} from "@/services/model/internal-approval.model";
import { AxiosResponse } from "axios";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";

export const useIntalnalApprovalService = () => {
  const { http } = useHttp();

  async function getList(criteria: InternalApprovalSearchReq): Promise<AxiosResponse<ServerPaginationRes<InternalApprovalSearchRes[]>>> {
    return await http.request({
      method: "post",
      url: "/api/InternalApproval/List",
      data: criteria,
    });
  }

  async function getWithApprovalType(id: string): Promise<AxiosResponse<ServerResponse<InternalApproval[]>>> {
    return await http.request({
      method: "get",
      url: `api/InternalApproval/with-approval-type/${id}`,
    });
  }

  async function create(payload: InternalApprovalReq): Promise<AxiosResponse<ServerResponse<InternalApproval>>> {
    return await http.request({
      method: "post",
      url: "api/InternalApproval",
      data: payload,
    });
  }

  async function update(payload: InternalApprovalReq): Promise<AxiosResponse<ServerResponse<InternalApproval>>> {
    return await http.request({
      method: "put",
      url: "api/InternalApproval",
      data: payload,
    });
  }

  async function deleteWithApprovalType(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/InternalApproval/${id}`,
    });
  }

  async function approvalAdded(): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/InternalApproval/approval-type-added`,
    });
  }

  async function getRenterAssetById(id: string): Promise<AxiosResponse<ServerResponse<ApproveRentRes>>> {
    return await http.request({
      method: "get",
      url: `api/InternalApproval/rental-asset/${id}`,
    });
  }
  async function getRenterApprovalList(criteria: RentApprovalSearchReq): Promise<AxiosResponse<ServerPaginationRes<RentApprovalRes[]>>> {
    return await http.request({
      method: "post",
      url: "/api/InternalApproval/rental-asset",
      data: criteria,
    });
  }

  async function updateApproveStatus(payload: ApprovalRentApproveReq): Promise<AxiosResponse<ServerResponse<RentApprovalRes>>> {
    return await http.request({
      method: "post",
      url: "api/InternalApproval/rental-asset/approve",
      data: payload,
    });
  }
  async function updateRejectStatus(payload: ApprovalRentRejectReq): Promise<AxiosResponse<ServerResponse<RentApprovalRes>>> {
    return await http.request({
      method: "post",
      url: "api/InternalApproval/rental-asset/reject",
      data: payload,
    });
  }

  return {
    getList,
    getWithApprovalType,
    create,
    update,
    deleteWithApprovalType,
    approvalAdded,
    getRenterAssetById,
    getRenterApprovalList,
    updateApproveStatus,
    updateRejectStatus,
  };
};
