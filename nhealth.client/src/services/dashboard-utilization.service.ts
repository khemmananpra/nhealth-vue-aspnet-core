import { useHttp } from "@/services/http.service";
import { GetUtilizationSearchReq, GetUtilizationPeriodSearchReq } from "@/services/model/dashboard-utilization.model";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useDashboardUtilizationService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getBrandDeviceUsage(criteria: GetUtilizationSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-of-asset-type",
      data: criteria,
    });
  }

  async function getBrandDeviceReserveStatus(criteria: GetUtilizationSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-reserve-status",
      data: criteria,
    });
  }

  async function getBrandDeviceReserveStatusDetail(criteria: GetUtilizationSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-reserve-status-detail",
      data: criteria,
    });
  }

  async function getBrandDeviceUsagePeriod(criteria: GetUtilizationSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-usage-period",
      data: criteria,
    });
  }

  async function getBrandDeviceUsageTransactionsPeriod(criteria: GetUtilizationSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-usage-transactions-period",
      data: criteria,
    });
  }

  function getDaysArray(start, end): Date[] {
    for (var arr = [] as any, dt = new Date(start); dt <= new Date(end); dt.setDate(dt.getDate() + 1)) {
      arr.push(new Date(dt));
    }
    return arr;
  }

  async function getUtilizationDeviceUsageDay(criteria: GetUtilizationPeriodSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/utilization-device-usage-day",
      data: criteria,
    });
  }

  return {
    getBrandDeviceUsage,
    getBrandDeviceReserveStatus,
    getBrandDeviceReserveStatusDetail,
    getBrandDeviceUsagePeriod,
    getBrandDeviceUsageTransactionsPeriod,
    getDaysArray,
    getUtilizationDeviceUsageDay,
  };
};
