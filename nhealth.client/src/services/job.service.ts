import { useHttp } from "@/services/http.service";
import { Option, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { GetJobListReq, GetJobListRes } from "@/services/model/job.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useJobService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getJobDetailOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Jobs/DetailOption",
    });
  }
  async function getJobDetailOptionAsset(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Jobs/DetailOptionAsset",
    });
  }

  async function getJobTypeOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Jobs/JobTypeOption",
    });
  }

  async function getJobStatusOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/Jobs/StatusOption",
    });
  }

  async function getList(criteria: GetJobListReq): Promise<AxiosResponse<ServerPaginationRes<GetJobListRes>>> {
    return await http.request({
      method: "post",
      url: "api/Jobs/List",
      data: criteria,
    });
  }

  async function downloadReport(criteria: GetJobListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Jobs/downloadreport`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getAssetJobList(criteria: GetJobListReq): Promise<AxiosResponse<ServerPaginationRes<GetJobListRes>>> {
    return await http.request({
      method: "post",
      url: "api/Jobs/AssetJobList",
      data: criteria,
    });
  }

  async function downloadReportAsset(criteria: GetJobListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Jobs/DownloadReportAsset`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getPmCalPlanList(criteria: GetJobListReq): Promise<AxiosResponse<ServerPaginationRes<GetJobListRes>>> {
    return await http.request({
      method: "post",
      url: "api/jobs/pm-cal-plan/search",
      data: criteria,
    });
  }

  async function downloadReportPmCalPlan(criteria: GetJobListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/jobs/pm-cal-plan/download`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getJobDetailOptionPmCalPlan(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/jobs/asset-draft/detail-options",
    });
  }

  async function getAssetDraftList(criteria: GetJobListReq): Promise<AxiosResponse<ServerPaginationRes<GetJobListRes>>> {
    return await http.request({
      method: "post",
      url: "api/jobs/asset-draft/search",
      data: criteria,
    });
  }

  async function downloadReportAssetDraft(criteria: GetJobListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/jobs/asset-draft/download`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getJobDetailOptionAssetDraft(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/jobs/asset-draft/detail-options",
    });
  }

  return {
    getJobDetailOption,
    getJobTypeOption,
    getJobStatusOption,
    getList,
    downloadReport,
    getAssetJobList,
    getJobDetailOptionAsset,
    downloadReportAsset,
    getPmCalPlanList,
    downloadReportPmCalPlan,
    getJobDetailOptionPmCalPlan,
    getAssetDraftList,
    downloadReportAssetDraft,
    getJobDetailOptionAssetDraft,
  };
};
