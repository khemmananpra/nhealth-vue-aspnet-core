import { useHttp } from "@/services/http.service";
import {
  GetBookingAssetListReq,
  GetBookingAssetListRes,
  GetBookingAssetWithModelReq,
  GetBookingAssetWithModelRes,
  BookingAsset,
  BookingAssetResponse,
  GetBookingAssetNotAvailableRes,
} from "@/services/model/booking-asset.model";
import { Option, ServerPaginationRes, ServerResponse, FileUploadRes, FileUploadImageRes } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useBookingAssetService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getList(criteria: GetBookingAssetListReq): Promise<AxiosResponse<ServerPaginationRes<GetBookingAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/booking/search",
      data: criteria,
    });
  }

  async function getฺBookingAssetWithModel(
    criteria: GetBookingAssetWithModelReq
  ): Promise<AxiosResponse<ServerResponse<GetBookingAssetWithModelRes>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/booking/model",
      data: criteria,
    }); 
  }

  async function getฺBookingAssetNotAvailableCalendar( criteria: GetBookingAssetListReq ): Promise<AxiosResponse<ServerResponse<GetBookingAssetNotAvailableRes[]>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/booking/not-available-calendar",
      data: criteria,
    });
  }

  async function create(payload: BookingAsset): Promise<AxiosResponse<ServerResponse<BookingAssetResponse>>> {
    return await http.request({
      method: "post",
      url: "api/borrow-asset/booking",
      data: payload,
    });
  }

  async function downloadReport(criteria: GetBookingAssetListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/borrow-asset/booking/download-report`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }  

  return {
    getList,
    getฺBookingAssetWithModel,
    getฺBookingAssetNotAvailableCalendar,
    create,
    downloadReport,
  };
};
