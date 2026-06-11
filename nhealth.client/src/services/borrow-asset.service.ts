import { useHttp } from "@/services/http.service";
import {
  GetBorrowAssetListRes,
  GetBorrowAssetListReq,
  GetAvaliableAssetReq,
  GetAvaliableAssetRes,
  BorrowTransaction,
  BorrowTransactionDetailWithAssetRes,
  borrowRejectReq,
  borrowReceiveReq,
  borrowReturnReq,
  GetAvaliableAssetNsmartReq,
  BorrowDelayCriteriaRequest,
  BorrowDelayResponse,
  GetNotAvaliableAssetWithQRReq,
  GetBookingTimeSlotListReq,
} from "@/services/model/borrow-asset.model";
import {
  GetBorrowReportSummaryReq,
  GetBorrowReportSummaryListRes,
  GetBorrowReportSummarySendIntReq,
  PerformanceSummaryListReq,
  PerformanceSummaryListRes,
} from "@/services/model/borrow-report.model";
import { Option, ServerPaginationRes, ServerResponse, FileUploadRes, FileUploadImageRes } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useBookingAssetService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getBorrowList(criteria: GetBorrowAssetListReq): Promise<AxiosResponse<ServerPaginationRes<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/search",
      data: criteria,
    });
  }

  async function getBookingTimeSlotList(criteria: GetBookingTimeSlotListReq): Promise<AxiosResponse<ServerPaginationRes<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/booking-time-slot/search",
      data: criteria,
    });
  }

  async function getBorrowById(id: string): Promise<AxiosResponse<ServerResponse<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "get",
      url: `api/borrow-asset/${id}`,
    });
  }

  async function getAssetAvaliableList(criteria: GetAvaliableAssetReq): Promise<AxiosResponse<ServerPaginationRes<GetAvaliableAssetRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/available-asset",
      data: criteria,
    });
  }

  async function updateProcessPrepare(payload: BorrowTransaction): Promise<AxiosResponse<ServerResponse<BorrowTransactionDetailWithAssetRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/prepare",
      data: payload,
    });
  }

  async function getBorrowDetailById(id: string): Promise<AxiosResponse<ServerResponse<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "get",
      url: `api/borrow-asset/details/${id}`,
    });
  }

  async function updateProcessReject(payload: borrowRejectReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/reject",
      data: payload,
    });
  }

  async function updateProcessReceive(payload: borrowReceiveReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/receive",
      data: payload,
    });
  }

  async function updateProcessReturn(payload: borrowReturnReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/return",
      data: payload,
    });
  }

  async function getAssetAvaliableNsmart(criteria: GetAvaliableAssetNsmartReq): Promise<AxiosResponse<ServerPaginationRes<GetAvaliableAssetRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/available-asset-nsmartcode",
      data: criteria,
    });
  }

  async function getBorrowHistory(criteria: BorrowDelayCriteriaRequest): Promise<AxiosResponse<ServerPaginationRes<BorrowDelayResponse>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/return/history",
      data: criteria,
    });
  }

  async function getValueBeforeValidated(criteria: GetAvaliableAssetNsmartReq): Promise<AxiosResponse<ServerResponse<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/validate-scan-qr",
      data: criteria,
    });
  }

  async function getNotAvailableAssetWithQR(criteria: GetNotAvaliableAssetWithQRReq): Promise<AxiosResponse<ServerResponse<GetBorrowAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/validate-return-scan-qr",
      data: criteria,
    });
  }

  async function downloadReport(criteria: GetBorrowAssetListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/borrow-asset/download-report`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadBookingTimeSlotReport(criteria: GetBookingTimeSlotListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/borrow-asset/booking-time-slot/download-report`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getBorrowAssetWaitingReturn(code: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/borrow-asset/asset-waiting-return/${code}`,
    });
  }

  async function getMedicalEquipmentAvailabilityList(
    criteria: GetBorrowReportSummarySendIntReq
  ): Promise<AxiosResponse<ServerResponse<GetBorrowReportSummaryListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/report/medical-equipment-availability/search",
      data: criteria,
    });
  }

  async function getEquipmentPoolSummaryList(criteria: PerformanceSummaryListReq): Promise<AxiosResponse<ServerResponse<PerformanceSummaryListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/report/equipment-pool-summary/search",
      data: criteria,
    });
  }

  async function downloadEquipmentPoolSummaryReport(criteria: PerformanceSummaryListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/borrow-asset/report/equipment-pool-summary/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadMedicalEquipmentAvailabilityReport(criteria: GetBorrowReportSummaryReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/borrow-asset/report/medical-equipment-availability/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  return {
    getBorrowList,
    getBorrowById,
    getAssetAvaliableList,
    updateProcessPrepare,
    getBorrowDetailById,
    updateProcessReject,
    updateProcessReceive,
    updateProcessReturn,
    getAssetAvaliableNsmart,
    getBorrowHistory,
    getValueBeforeValidated,
    getNotAvailableAssetWithQR,
    downloadReport,
    downloadBookingTimeSlotReport,
    getBookingTimeSlotList,
    getBorrowAssetWaitingReturn,
    getMedicalEquipmentAvailabilityList,
    getEquipmentPoolSummaryList,
    downloadEquipmentPoolSummaryReport,
    downloadMedicalEquipmentAvailabilityReport,
  };
};
