import { useHttp } from "@/services/http.service";
import { Option, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";

export const useDataOptionService = () => {
  const { http } = useHttp();

  function getOptionCodeWithName( option:Option[] | any, name:string){

    if( !name ) return null;
    
    const opt = option.find( op => op.name === name ) as Option;
    if( !!opt ) return opt.code;

    throw new Error("Option code not found");
  }

  function getOptionNameWithCode( option:Option[] | any, code:string | number | null){

    if( !code ) return null;

    const opt = option.find( op => op.code === code ) as Option;
    if( !!opt ) return opt.name;

    throw new Error("Option name not found");
  }

  async function getIssuePeriod(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/issue_period",
    });
  }
  async function getProductAssetType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/ProductAssetType",
    });
  }
  async function getSaleType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/SalesType",
    });
  }
  async function getSortingOptions(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/sorting_options",
    });
  }
  async function getProductApproveStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/ApproveProductStatus",
    });
  }
  async function getCancelOrderOptions(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/cancel_order_reason",
    });
  }
  async function getModelDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/model-dashboard",
    });
  }
  async function getBrandDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/brand-dashboard",
    });
  }
  async function getAssetTypeDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-type-dashboard",
    });
  }
  async function getAssetCategoryDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-category-dashboard",
    });
  }
  async function getDepartmentDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/sub-department-dashboard",
    });
  }
  async function getReserveSubDepartmentDashboard(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/DataOptions/reserve-sub-department-dashboard",
    });
  }
  async function getAssetStatus(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/assetstatus",
    });
  }
  async function getBorrowStatus(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/borrow_status",
    });
  }
  async function getTags(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/tags",
    });
  }
  async function getApproveType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/approval-type",
    });
  }
  async function getApprovalRent(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/portal-approval-rent-role",
    });
  }
  async function getPmCalRequestType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/pm-cal-request-type",
    });
  }
  async function getRepairRequestType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/dataoptions/asset-repair-request-type",
    });
  }
  async function getUrgentStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/service-urgent-status",
    });
  }
  async function getRepairStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-repair-status",
    });
  }
  async function getNetworkGroup(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/network-group",
    });
  }
  async function getReportRepairStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/report-repair-status",
    });
  }
  async function getRiskLevel(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/risk-level",
    });
  }
  async function getRepairResultStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-result-status",
    });
  }
  async function getPmCalType(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/pm-cal-type",
    });
  }
  async function getPmCalAction(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/pm-cal-action",
    });
  }
  async function getTeam(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/team",
    });
  }
  async function getVendor(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/vendor",
    });
  }
  async function getAssetPmCalGrouping(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/dataoptions/asset-pm-cal-grouping",
    });
  }
  async function getRepairCostOptions(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/dataoptions/repair-cost",
    });
  }
  async function getAssetPmCalWorkOrderStatus(action:string | null = null): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: `api/DataOptions/asset-pm-cal-work-order-status${ !!action ? `/${action}` : '' }`,
    });
  }
  async function getAssetPmCalWorkOrderStatusPending(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-pm-cal-work-order-status-pending",
    });
  }
  async function getAssetPmCalWorkOrderResult(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/work-order-result",
    });
  }
  async function getAssetPmCalWorkOrderReason(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/work-order-reason",
    });
  }
  async function getAssetPmCalEngineer(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/pm-cal-engineer",
    });
  }
  async function getAssetPmCalApprover(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/pm-cal-approver",
    });
  }
  async function getAssetOwnerShip(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-ownership",
    });
  }
  async function getCaseAnalyzing(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/case-analyzing",
    });
  }
  async function getAssetRepairHistoryStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-repair-history-status",
    });
  }
  async function getAssetRepairHistorySubStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-repair-history-sub-status",
    });
  }
  async function getRepairBy(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-by",
    });
  }  
  async function getRepairLocation(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-location",
    });
  } 
  async function getAssetRepairEngineer(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-engineer",
    });
  }
  async function getRepairDeliveryBy(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/asset-repair-delivery-by",
    });
  }
  async function getRepairInspectionClass(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair_inspection_class_const",
    });
  }
  async function getRepairInspectionType(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair_inspection_type_const",
    });
  }
  async function getRepairInspectionApprove(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-approve-inspection",
    });
  }
  async function getRepairInspectionStatus(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/repair-inspection-status",
    });
  }
  async function getBuildings(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return http.request({
      method: "get",
      url: "api/DataOptions/buildings",
    });
  }
  return {
    getOptionCodeWithName,
    getOptionNameWithCode,

    getIssuePeriod,
    getProductAssetType,
    getSaleType,
    getSortingOptions,
    getProductApproveStatus,
    getCancelOrderOptions,
    getModelDashboard,
    getBrandDashboard,
    getAssetTypeDashboard,
    getAssetCategoryDashboard,
    getDepartmentDashboard,
    getReserveSubDepartmentDashboard,
    getAssetStatus,
    getBorrowStatus,
    getTags,
    getApproveType,
    getApprovalRent,

    getPmCalRequestType,
    getRepairRequestType,
    getUrgentStatus,
    getRepairStatus,
    getNetworkGroup,
    getReportRepairStatus,
    getRiskLevel,
    getRepairResultStatus,
    getPmCalType,
    getPmCalAction,
    getTeam,
    getVendor,
    getAssetPmCalGrouping,
    getRepairCostOptions,
    getAssetPmCalWorkOrderStatus,
    getAssetPmCalWorkOrderStatusPending,
    getAssetPmCalWorkOrderResult,
    getAssetPmCalWorkOrderReason,
    getAssetPmCalEngineer,
    getAssetPmCalApprover,
    getAssetOwnerShip,
    getCaseAnalyzing,
    getAssetRepairHistoryStatus,
    getAssetRepairHistorySubStatus,
    getRepairBy,
    getRepairLocation,
    getAssetRepairEngineer,
    getRepairDeliveryBy,

    getRepairInspectionClass,
    getRepairInspectionType,
    getRepairInspectionApprove,
    getRepairInspectionStatus,

    getBuildings,
  };
};
