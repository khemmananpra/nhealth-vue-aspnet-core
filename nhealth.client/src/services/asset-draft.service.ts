import { AssetItemDraft, AssetItemDraftSubmitTemp, GetAssetDraftListReq, GetAssetDraftListRes } from "@/services/model/asset-draft.model";
import { AxiosResponse } from "axios";
import { FileUploadRes, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { useHttp } from "@/services/http.service";
import { useNotification } from "@/stores/notification.store";

export const useAssetDraftService = () => {
  
  const { http, createDownloadLink } = useHttp(); 
  const notification = useNotification();

  async function getList(criteria: GetAssetDraftListReq): Promise<AxiosResponse<ServerPaginationRes<GetAssetDraftListRes>>> {
    return await http.request({
      method: "post",
      url: "/api/assetitems/draft/list",
      data: criteria
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `/api/assetitems/draft/${id}`
    });
  }

  async function create(payload: AssetItemDraft): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/assetitems/draft",
      data: payload
    });
  }

  async function update(payload: AssetItemDraft): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/assetitems/draft",
      data: payload
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/assetitems/draft/${id}`
    });
  }

  async function transfer(payload: AssetItemDraft): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: `api/assetitems/draft/transfer`,
      data: payload
    });
  }

  async function downloadReport(criteria: GetAssetDraftListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/assetitems/draft/export`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadDraftTemplate(): Promise<any> {
    try {
      const response = await http.request({
        method: "post",
        url: `api/AssetItems/draft/template`,
        responseType: "blob", 
      });

      createDownloadLink(response);
    } catch (err) {
      throw err;
    }
  }

  async function uploadDraftTemplate(file: File): Promise<AxiosResponse<ServerResponse<FileUploadRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/AssetItems/draft/upload-temp", formData);
  }

  async function submitData(payload: AssetItemDraftSubmitTemp): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/AssetItems/draft/submit-data",
      data: payload,
    });
  }

  async function exportData(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/AssetItems/draft/export-job/${id}`,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  return { 
    getList,
    getById,
    create,
    update,
    transfer,
    deleteById,
    downloadReport,
    downloadDraftTemplate,
    uploadDraftTemplate,
    submitData,
    exportData,
  };
};