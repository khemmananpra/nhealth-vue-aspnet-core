import { useHttp } from "@/services/http.service";
import { GetOverviewReq, GetOverviewSearchReq } from "@/services/model/dashboard.model";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useDashboardService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getRiskLevel(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/risk_level",
      data: criteria,
    });
  }

  async function getAssetType(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/asset_type",
      data: criteria,
    });
  }

  async function getAssetCategory(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/asset_category",
      data: criteria,
    });
  }

  async function getBrands(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/brand",
      data: criteria,
    });
  }

  async function getModels(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/model",
      data: criteria,
    });
  }

  async function getDepartment(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/department",
      data: criteria,
    });
  }

  async function getBuilding(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/building",
      data: criteria,
    });
  }

  async function getFloor(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/floor",
      data: criteria,
    });
  }

  async function getClassification(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/classification",
      data: criteria,
    });
  }

  async function getAssetStatus(criteria: GetOverviewReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/asset_status",
      data: criteria,
    });
  }

  async function getOverallDevice(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-inventory",
      data: criteria,
    });
  }

  async function getUseageDetailDevice(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-usesage-detail",
      data: criteria,
    });
  }

  async function getAssetDevice(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-by-asset",
      data: criteria,
    });
  }

  async function getAssetDeviceRequiring(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-return",
      data: criteria,
    });
  }

  async function getAssetDeviceRequiringDetail(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-return-detail",
      data: criteria,
    });
  }

  async function getAssetDeviceRequiringPm(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-pm",
      data: criteria,
    });
  }

  async function getAssetDeviceRequiringPmDetail(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-pm-detail",
      data: criteria,
    });
  }

  async function getAssetDeviceRequiringCalibration(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-calibration",
      data: criteria,
    });
  }
  
  async function getAssetDeviceRequiringCalibrationDetail(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-requiring-calibration-detail",
      data: criteria,
    });
  }

  async function getAssetDeviceCalunderRepair(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-under-repair",
      data: criteria,
    });
  }

  async function getAssetDeviceCalunderRepairDetail(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-under-repair-detail",
      data: criteria,
    });
  }

  async function getAssetDeviceExpireWarranty(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-expire-warranty",
      data: criteria,
    });
  }

  async function getAssetDeviceExpireWarrantyDetail(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-expire-warranty-detail",
      data: criteria,
    });
  }

  async function getAssetDeviceLocation(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-by-asset-location",
      data: criteria,
    });
  }

  async function getALlAssetDeviceByCriteria(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-all-type-by-criteria",
      data: criteria,
    });
  }
  
  async function getALlAssetDeviceLocationByCriteria(criteria: GetOverviewSearchReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/Dashboard/device-all-asset-location-by-criteria",
      data: criteria,
    });
  }

  return {
    getRiskLevel,
    getAssetType,
    getAssetCategory,
    getBrands,
    getModels,
    getDepartment,
    getBuilding,
    getFloor,
    getClassification,
    getAssetStatus,
    getOverallDevice,
    getUseageDetailDevice,
    getAssetDevice,
    getAssetDeviceRequiring,
    getAssetDeviceRequiringPm,
    getAssetDeviceRequiringCalibration,
    getAssetDeviceCalunderRepair,
    getAssetDeviceExpireWarranty,
    getAssetDeviceRequiringDetail,
    getAssetDeviceRequiringPmDetail,
    getAssetDeviceRequiringCalibrationDetail,
    getAssetDeviceCalunderRepairDetail,
    getAssetDeviceExpireWarrantyDetail,
    getAssetDeviceLocation,
    getALlAssetDeviceByCriteria,
    getALlAssetDeviceLocationByCriteria,
  };
};
