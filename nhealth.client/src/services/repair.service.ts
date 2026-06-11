import { useHttp } from "@/services/http.service";
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";
import { 
  RepairStatusReq,
  RepairStatusRes,
  ReportTotalReapirJobsReq,
  ReportTotalReapirJobsRes,
  ReportReapirCostByDepartmentReq,
  ReportReapirCostByDepartmentRes,
  ReportReapirCostByDepartmentDetailReq,
  ReportReapirCostByDepartmentDetailRes,
  ReportReapirCostByAssetReq,
  ReportReapirCostByAssetRes,
  ReportDecommissionByRepairCostReq,
  ReportDecommissionByRepairCostRes,
} from "./model/report.model";
import { 
  
  RepairAssetSearchReq, 
  RepairAssetSearchRes, 
  RepairTimeStatusRes, 
  
  RepairInspacetionConstRes, 
  RepairInspection, 
  RepairInspectionDetail, 
  RepairInspectionInfoRes, 
  RepairWorkOrderInspectionSearchRes, 
  RepairWorkOrderInspRes, 
  RepairWorkOrderSearchReq, 
  RepairWorkOrderSearchRes, 
  RequstRepairAssetReq,
  RequstRepairComponentReq

} from "./model/repair.model"; 
export const useRepairAssetService = () => {
    const { http, createDownloadLink } = useHttp();
    const notification = useNotification();

    //#region Report

    async function getTotalRepairJobsList(criteria: ReportTotalReapirJobsReq): Promise<AxiosResponse<ServerPaginationRes<ReportTotalReapirJobsRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/total-repair-jobs/search",
        data: criteria,
      });
    }

    async function downloadTotalRepairJobsList(criteria: ReportTotalReapirJobsReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/total-repair-jobs/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getRepairStatisList(criteria: RepairStatusReq): Promise<AxiosResponse<ServerPaginationRes<RepairStatusRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/repair-status/search",
        data: criteria,
      });
    }

    async function downloadRepairStatisList(criteria: ReportTotalReapirJobsReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/repair-status/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getRepairCostByDepartment(criteria: ReportReapirCostByDepartmentReq): Promise<AxiosResponse<ServerPaginationRes<ReportReapirCostByDepartmentRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/repair-cost-by-department/search",
        data: criteria,
      });
    }

    async function downloadRepairCostByDepartment(criteria: ReportReapirCostByDepartmentReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/repair-cost-by-department/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getRepairCostByDepartmentDetail(criteria: ReportReapirCostByDepartmentDetailReq): Promise<AxiosResponse<ServerPaginationRes<ReportReapirCostByDepartmentDetailRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/repair-cost-by-department/detail/search",
        data: criteria,
      });
    }

    async function downloadRepairCostByDepartmentDetail(criteria: ReportReapirCostByDepartmentDetailReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/repair-cost-by-department/detail/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getRepairCostByAsset(criteria: ReportReapirCostByAssetReq): Promise<AxiosResponse<ServerPaginationRes<ReportReapirCostByAssetRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/repair-cost-by-asset/search",
        data: criteria,
      });
    }

    async function downloadRepairCostByAsset(criteria: ReportReapirCostByAssetReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/repair-cost-by-asset/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getDecommissionByRepairCost(criteria: ReportDecommissionByRepairCostReq): Promise<AxiosResponse<ServerPaginationRes<ReportDecommissionByRepairCostRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/report/decommission-by-repair-cost/search",
        data: criteria,
      });
    }

    async function downloadDecommissionByRepairCost(criteria: ReportDecommissionByRepairCostReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/report/decommission-by-repair-cost/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    //#endregion

    //#region Repair Request
    
    async function createRequestAsset( payload: RequstRepairAssetReq & { files: { file_uuid?: string } } ): Promise<AxiosResponse<RequstRepairAssetReq & { work_order_no?: string }>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/request/asset",
        data: payload,
        timeout: 100000,
      });
    }
    
    async function createRequestComponent( payload: RequstRepairComponentReq & { files: { file_uuid?: string } } ): Promise<AxiosResponse<RequstRepairAssetReq & { work_order_no?: string }>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/request/component",
        data: payload,
        timeout: 100000,
      });
    }

    async function searchAssetRepair(criteria: RepairAssetSearchReq): Promise<AxiosResponse<ServerPaginationRes<RepairAssetSearchRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/request/search",
        data: criteria,
      });
    }
    
    async function exportAssetRepair(criteria: RepairAssetSearchReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/request/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getRepairDetail(uuid: string): Promise<AxiosResponse<RepairAssetSearchRes>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/request/asset/${uuid}`,
      });
    }

    async function getRepairFile(id: string): Promise<any> {
      try {
        const response = await http.request({
          method: "get",
          url: `api/Files/download/${id}`,
          responseType: "blob",
        });
  
        return URL.createObjectURL(response.data);
      } catch (err) {
        throw err;
      }
    }

    async function downloadRepairFile(id: string): Promise<any> {
      try {
        const response = await http.request({
          method: "get",
          url: `api/Files/download/${id}`,
          responseType: "blob",
        });
  
        createDownloadLink(response);
      } catch (err) {
        throw err;
      }
    }

    async function uploadFile(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
      const formData = new FormData();
      formData.append("files", file);
      return await http.postForm("api/repair-asset/request/upload-file", formData);
    }

    //#endregion

    //#region Reapir Work Order

    async function workOrderUploadFile(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
      const formData = new FormData();
      formData.append("files", file);
      return await http.postForm("api/repair-asset/work-order/upload-file", formData);
    }

    async function searchAssetRepairWorkOrder(criteria: RepairWorkOrderSearchReq): Promise<AxiosResponse<ServerPaginationRes<RepairWorkOrderSearchRes>>> {
      return await http.request({
        method: "post",
        url: "api/repair-asset/work-order/search",
        data: criteria,
      });
    }
    
    async function exportAssetRepairWorkOrder(criteria: RepairWorkOrderSearchReq): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/work-order/export`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }
    
    async function getAssetRepairWorkOrder(uuid: string): Promise<void> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/work-order/${uuid}`,
      });
    }
    
    async function acceptAssetRepairWorkOrder(payload: any): Promise<AxiosResponse<ServerResponse<any>>> {
      return await http.request({
        method: "put",
        url: `api/repair-asset/work-order/accept`,
        data: payload,
      });
    }
    
    async function getAssetRepairWorkOrderRecord(uuid: string): Promise<AxiosResponse<ServerResponse<any>>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/work-order/record/${uuid}`,
      });
    }

    async function recordAssetRepairWorkOrder(payload: any): Promise<AxiosResponse<ServerResponse<any>>> {
      return await http.request({
        method: "put",
        url: `api/repair-asset/work-order/record`,
        data: payload,
      });
    }

    async function downloadDeliveryRepairForm(criteria: any): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/work-order/record/repair-delivery-form`,
          data: criteria,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function getCountAssetRepairWorkOrderStatus(): Promise<AxiosResponse<ServerResponse<any>>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/work-order/count-status`,
      });
    }
    
    async function downloadRequisitionSparePartForm(code: string): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/work-order/record/requisition-spare-part/${code}`,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }
    
    async function downloadSummaryWorkOrderForm(code: string): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/work-order/record/summary-work-order/${code}`,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }
    
    async function submitUploadSignWorkOrder(data: any): Promise<void> {
        return await http.request({
          method: "patch", 
          url: `api/repair-asset/work-order/record/submit-upload-sign-work-order`,
          data: data,
        });
    }
    
    async function getRepairHasInspection(code: string): Promise<AxiosResponse<ServerResponse<any>>> {
        return await http.request({
          method: "get", 
          url: `api/repair-asset/work-order/record/inspection-process/${code}`,
        });
    }
    
    //#endregion

    //#region Repair History
    async function getAssetRepairTimeLineStatus(uuid: string): Promise<AxiosResponse<ServerResponse<RepairTimeStatusRes[]>>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/timeline-status/${uuid}`,
      });
    }
    //#endregion
    
    //#region Repair Inspection

    async function getRepairWorkOrderInspection(uuid: string): Promise<AxiosResponse<ServerResponse<RepairInspection>>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/inspection/${uuid}`,
      });
    }

    async function getRepairInspectionConst(payload: any): Promise<AxiosResponse<ServerResponse<RepairInspacetionConstRes[]>>> {
      return await http.request({
        method: "post",
        url: `api/repair-asset/inspection/constant`,
        data: payload,
      });
    }

    async function saveRepairInspection(payload: any): Promise<AxiosResponse<ServerResponse<RepairWorkOrderInspRes>>> {
      return await http.request({
        method: "post",
        url: `api/repair-asset/inspection`,
        data: payload,
      });
    }

    async function sendToApproveRepairInspection(payload: any): Promise<AxiosResponse<ServerResponse<RepairWorkOrderInspRes>>> {
      return await http.request({
        method: "put",
        url: `api/repair-asset/inspection/send-to-approve`,
        data: payload,
      });
    }

    async function recallRepairInspectionApproval(uuid: string): Promise<AxiosResponse<ServerResponse<RepairWorkOrderInspRes>>> {
      return await http.request({
        method: "put",
        url: `api/repair-asset/inspection/recall/${uuid}`,
      });
    }

    async function searchRepairWorkOrderInspection(payload: any): Promise<AxiosResponse<ServerResponse<RepairWorkOrderInspectionSearchRes[]>>> {
      return await http.request({
        method: "post",
        url: `api/repair-asset/inspection/search`,
        data: payload,
      });
    }

    async function getRepairWorkOrderInfoToApproveInspection(code: any): Promise<AxiosResponse<ServerResponse<RepairInspectionInfoRes>>> {
      return await http.request({
        method: "get",
        url: `api/repair-asset/inspection/info/${code}` 
      });
    }

    async function approveInspection(payload:any): Promise<AxiosResponse<ServerResponse<RepairInspectionInfoRes>>> {
      return await http.request({
        method: "put",
        url: `api/repair-asset/inspection/approval`,
        data: payload
      });
    }

    async function exportRepairInspectionForApprove(payload: any): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/inspection/export`,
          data: payload,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }

    async function downloadInspectionRepairForm(code: string): Promise<void> {
      try {
        const response = await http.request({
          method: "post",
          responseType: "blob",
          url: `api/repair-asset/inspection/repair-inspection-form/${code}`,
        });

        createDownloadLink(response);
      } catch (err) {
        notification.error({ error: err });
      }
    }
    //#endregion
    
    return {
      //#region Report
      getTotalRepairJobsList,
      downloadTotalRepairJobsList,
      getRepairStatisList,
      downloadRepairStatisList,
      getRepairCostByDepartment,
      downloadRepairCostByDepartment,
      getRepairCostByDepartmentDetail,
      downloadRepairCostByDepartmentDetail,
      getRepairCostByAsset,
      downloadRepairCostByAsset,
      getDecommissionByRepairCost,
      downloadDecommissionByRepairCost,
      //#endregion

      //#region Repair Request
      createRequestAsset,
      createRequestComponent,
      searchAssetRepair,
      exportAssetRepair,
      getRepairDetail,
      getRepairFile,
      downloadRepairFile,
      uploadFile,
      //#endregion

      //#region Repaor Work Order
      workOrderUploadFile,
      searchAssetRepairWorkOrder,
      exportAssetRepairWorkOrder,
      getAssetRepairWorkOrder,

      acceptAssetRepairWorkOrder,
      getAssetRepairWorkOrderRecord,
      recordAssetRepairWorkOrder,
      downloadDeliveryRepairForm,

      getCountAssetRepairWorkOrderStatus,
      downloadRequisitionSparePartForm,
      downloadSummaryWorkOrderForm,
      submitUploadSignWorkOrder,

      getRepairHasInspection,
      //#endregion

      //#region Repair Inspection

      saveRepairInspection,

      getRepairWorkOrderInspection,
      getRepairInspectionConst,
      sendToApproveRepairInspection,
      recallRepairInspectionApproval,

      getRepairWorkOrderInfoToApproveInspection,
      searchRepairWorkOrderInspection,
      approveInspection,
      exportRepairInspectionForApprove,

      downloadInspectionRepairForm,
      //#endregion

      //#region Repair History
      getAssetRepairTimeLineStatus,

      //#endregion

    }
}