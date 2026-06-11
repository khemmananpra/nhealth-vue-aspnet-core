import { useHttp } from "@/services/http.service";
import { ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";
import { 
  PmCalPlanTempateCriteria, 
  PmCalPlanRes, 
  PmCalPlanSearchCriteria, 
  PmCalPlanReq, 
  PmCalWorkOrderManagementProcess, 
  PmCalWorkOrderManagement, 
  PmCalPlanReportCriteria, 
  PmCalPlanAnnualMaintenanceRes,
  PmCalWorkOrderToNCerReq,
  PmCalWorkOrderToNCerRes,
  PmCalWorkOrderApprovementListReq,
  PmCalWorkOrderApprovementListRes,
} from "./model/pm-cal.model";

import { 
  PmCalWorkOrderReq, 
  PmCalWorkOrderRes, 
  PmCalPlanForWorkOrderRes, 
  PmCalPlanForWorkOrderReq,
  PmCalWorkOrderManagementListRes, 
  PmCalWorkOrderManagementListReq,
  ToolingForWorkOrderRes, 
  CheckListForWorkOrderRes,
  PmCalWorkOrderCheckListRes, 
} from "./model/pm-cal.model";

import { 
  ReportPmCalMonthlyToolsReq, 
  ReportPmCalMonthlyToolsRes, 
  ReportPmCalPendingReq, 
  ReportPmCalPendingRes, 
  ReportPmCalAllStatusReq, 
  ReportPmCalAllStatusRes 
} from "./model/report.model";
export const usePmCalAssetService = () => {
  const { http, createDownloadLink, openPreview } = useHttp();
  const notification = useNotification();

  async function uploadPlan(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/pm-cal/plan/upload-file", formData);
  }

  async function cancelUploadPlan(uuid: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.delete(`api/pm-cal/plan/upload-file/${uuid}`);
  }

  async function downloadPlanTemplate(criteria: PmCalPlanTempateCriteria) {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        data: criteria,
        url: `api/pm-cal/plan/template`,
        timeout: 120000,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getPmCalPlanList(criteria: PmCalPlanSearchCriteria): Promise<AxiosResponse<ServerPaginationRes<PmCalPlanRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/plan/search",
      data: criteria,
    });
  }

  async function getPmCalPlanById(id: string): Promise<AxiosResponse<ServerResponse<PmCalPlanRes[]>>> {
    return await http.request({
      method: "get",
      url: `api/pm-cal/plan/${id}`,
    });
  }

  async function createPlanPm(payload: PmCalPlanReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: `api/pm-cal/plan`,
      data: payload,
    });
  }

  async function downloadPmCalPlanReport(criteria: PmCalPlanSearchCriteria): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/plan/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function exportJobResult(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/pm-cal/plan/export-job-result/${id}`,
        timeout: 100000,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getPmCalPlanDetailList(criteria: PmCalPlanSearchCriteria): Promise<AxiosResponse<ServerPaginationRes<PmCalPlanRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/plan/search-detail",
      data: criteria,
    });
  }

  async function validatePmCalPlan(payload: PmCalPlanReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: `api/pm-cal/plan/validate`,
      data: payload,
    });
  }

  async function deletePmCalPlanById(id: string): Promise<AxiosResponse<any>> {
    return await http.request({
      method: "delete",
      url: `api/pm-cal/plan/${id}`
    });
  }

  //report

  // async function downloadReportPmCalPlanPerYear(criteria: ReportPmCalPlanPerYearReq): Promise<void> {
  //   try {
  //     const response = await http.request({
  //       method: "post",
  //       responseType: "blob",
  //       url: `api/pm-cal/plan/report/per-year/export`,
  //       data: criteria,
  //     });

  //     createDownloadLink(response);
  //   } catch (err) {
  //     notification.error({ error: err });
  //   }
  // }

  async function getPmCalMonthlyTools(criteria: ReportPmCalMonthlyToolsReq): Promise<AxiosResponse<ServerPaginationRes<ReportPmCalMonthlyToolsRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/report/monthly-tools/search",
      data: criteria,
    });
  }

  async function downloadPmCalMonthlyTools(criteria: ReportPmCalMonthlyToolsReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/report/monthly-tools/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getPmCalPending(criteria: ReportPmCalPendingReq): Promise<AxiosResponse<ServerPaginationRes<ReportPmCalPendingRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/report/pending/search",
      data: criteria,
    });
  }

  async function downloadPmCalPending(criteria: ReportPmCalPendingReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/report/pending/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getPmCalAllStatus(criteria: ReportPmCalAllStatusReq): Promise<AxiosResponse<ServerPaginationRes<ReportPmCalAllStatusRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/report/all-status/search",
      data: criteria,
    });
  }

  async function downloadPmCalAllStatus(criteria: ReportPmCalAllStatusReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/report/all-status/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  //work order
  
  async function getPmCalWorkOrderList(criteria: PmCalWorkOrderReq): Promise<AxiosResponse<ServerPaginationRes<PmCalWorkOrderRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/search",
      data: criteria,
    });
  }
  
  async function getPmCalWorkOrderDetail(criteria: PmCalWorkOrderReq): Promise<AxiosResponse<ServerPaginationRes<PmCalPlanForWorkOrderRes & {work_order_no?: string | null}>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/detail",
      data: criteria,
    });
  }
  
  async function getPmCalPlanForWorkOrder(criteria: PmCalPlanForWorkOrderReq): Promise<AxiosResponse<ServerPaginationRes<PmCalPlanForWorkOrderRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/plan",
      data: criteria,
    });
  }
  
  async function submitPmCalPlanForWorkOrder(criteria: PmCalPlanForWorkOrderReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order",
      data: criteria,
    });
  }
  
  async function exportPmCalWorkOrder(criteria: PmCalWorkOrderReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function exportPmCalWorkOrderDetail(criteria: PmCalWorkOrderReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/detail/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function exportPmCalPlanForWorkOrder(criteria: PmCalPlanForWorkOrderReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/plan/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function getPmCalWorkOrderManagementList(criteria: PmCalWorkOrderManagementListReq): Promise<AxiosResponse<ServerPaginationRes<PmCalWorkOrderManagementListRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/management/search",
      data: criteria,
    });
  }  
  
  async function getPmCalWorkOrderManagement(code: string): Promise<AxiosResponse<ServerResponse<PmCalWorkOrderManagementProcess>>> {
    return await http.request({
      method: "get",
      url: `api/pm-cal/work-order/management/${code}`, 
    });
  }
  
  async function deletePmCalWorkOrderManagement(code: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/pm-cal/work-order/management/${code}`, 
    });
  }

  async function uploadCert(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/pm-cal/work-order/management/upload", formData);
  }

  async function downloadWorkOrderCert(id: string): Promise<any> {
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

  async function downloadExportWorkOrderCert(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "get", 
        responseType: "blob",
        url: `api/Files/download/${id}`,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadWorkOrderOriginalCert(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "post", 
        responseType: "blob",
        url: `api/pm-cal/work-order/management/cert/download`,
        data: { uuid : id }
      });
      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadWorkOrderCopyCert(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "post", 
        responseType: "blob",
        url: `api/pm-cal/work-order/management/cert/download-copy`,
        data: { uuid : id }
      });
      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function pmCalWorkOrderManagement(entity: PmCalWorkOrderManagement): Promise<AxiosResponse<ServerResponse<PmCalWorkOrderManagementProcess>>> {
    return await http.request({
      method: "put",
      url: `api/pm-cal/work-order/management`, 
      data: entity,
    });
  }

  async function toolingForWorkOrderManagement(): Promise<AxiosResponse<ServerResponse<ToolingForWorkOrderRes[]>>> {
    return await http.request({
      method: "get",
      url: `api/tooling/for-work-order/list`,  
    });
  }

  async function checkListForWorkOrderManagement(criteria: CheckListForWorkOrderRes): Promise<AxiosResponse<ServerResponse<PmCalWorkOrderCheckListRes>>> {
    return await http.request({
      method: "post",
      url: `api/pm-cal/work-order/checklist-data`,
      data: criteria,
    });
  } 

  async function submitCheckListWorkOrderManagement(criteria: any): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: `api/pm-cal/work-order/checklist`,
      data: criteria,
    });
  }

  async function previewCertWorkOrderManagement(criteria: any):  Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/management/cert/preview`,
        data: criteria,
      });

      openPreview(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadCopyCertWorkOrderManagement(criteria: any):  Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/management/cert/download-copy`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  // end work order
    
  async function getPmCalPlanAnnualMaintenanceList(criteria: PmCalPlanReportCriteria): Promise<AxiosResponse<ServerPaginationRes<PmCalPlanAnnualMaintenanceRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/plan/report/annual-maintenance/search",
      data: criteria,
    });
  }
  
  async function exportPmCalPlanAnnualMaintenance(criteria: PmCalPlanReportCriteria): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/plan/report/annual-maintenance/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function searchPmCalWorkOrderToNCer(criteria: PmCalWorkOrderToNCerReq): Promise<AxiosResponse<ServerPaginationRes<PmCalWorkOrderToNCerRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/report/ncer/search",
      data: criteria,
    });
  }

  async function exportPmCalWorkOrderToNCer(criteria: PmCalWorkOrderToNCerReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: "api/pm-cal/work-order/report/ncer/export",
        data: criteria,
      });
      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function deleteCertPmCalWorkOrder(dto:any): Promise<void> {
    try {
      return await http.request({
        method: "post",
        url: `api/pm-cal/work-order/management/remove-upload`,  
        data: dto,
      }); 
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function exportPmCalWorkOrderManagement(criteria: PmCalWorkOrderManagementListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/work-order/management/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  
  async function getPmCalWorkOrderApprovementList(criteria: PmCalWorkOrderApprovementListReq): Promise<AxiosResponse<ServerPaginationRes<PmCalWorkOrderApprovementListRes>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/work-order/approvement/search",
      data: criteria,
    });
  } 

  async function approveWorkOrderManagement(criteria: any): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: `api/pm-cal/work-order/approvement`,
      data: criteria,
    });
  } 

  async function changeApproveWorkOrderManagement(uuid: any): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "patch",
      url: `api/pm-cal/work-order/management/change-approver/${uuid}`,
    });
  }

  return {
    uploadPlan,
    cancelUploadPlan,
    downloadPlanTemplate,
    getPmCalPlanList,
    getPmCalPlanById,
    createPlanPm,
    downloadPmCalPlanReport,
    getPmCalPlanDetailList,
    validatePmCalPlan,
    exportJobResult,
    deletePmCalPlanById,
    //report
    // downloadReportPmCalPlanPerYear,
    getPmCalMonthlyTools,
    downloadPmCalMonthlyTools,
    getPmCalPending,
    downloadPmCalPending,
    getPmCalAllStatus,
    downloadPmCalAllStatus,
    //work order
    getPmCalWorkOrderList,
    getPmCalWorkOrderDetail,
    getPmCalPlanForWorkOrder,
    submitPmCalPlanForWorkOrder,
    exportPmCalWorkOrder,
    exportPmCalWorkOrderDetail,
    exportPmCalPlanForWorkOrder,
    getPmCalWorkOrderManagementList,
    getPmCalWorkOrderManagement,
    deletePmCalWorkOrderManagement,
    uploadCert,
    downloadWorkOrderCert,
    pmCalWorkOrderManagement,
    checkListForWorkOrderManagement,
    submitCheckListWorkOrderManagement,
    downloadExportWorkOrderCert,
    deleteCertPmCalWorkOrder,
    previewCertWorkOrderManagement,
    downloadCopyCertWorkOrderManagement,
    downloadWorkOrderOriginalCert,
    downloadWorkOrderCopyCert,
    //
    getPmCalPlanAnnualMaintenanceList,
    exportPmCalPlanAnnualMaintenance,
    toolingForWorkOrderManagement,
    searchPmCalWorkOrderToNCer,
    exportPmCalWorkOrderToNCer,
    exportPmCalWorkOrderManagement,
    getPmCalWorkOrderApprovementList,
    approveWorkOrderManagement,
    changeApproveWorkOrderManagement,
  };
};
