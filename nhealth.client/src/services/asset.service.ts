import { useHttp } from "@/services/http.service";
import {
  AssetItem,
  GetAssetByModelRes,
  GetAssetListReq,
  GetAssetListRes,
  SearchProductAssetReq,
  SearchProductAssetRes,
  AssetSubmitDataReq,
  GetAssetPoolAndTagListRes,
  GetAssetPoolAndTagListReq,
  AssetPoolRequest,
  AssetPoolResponse,
  AssetItemTag,
  AssetTagsRequest,
  TagRequest,
  TagResponse,
  Tags,
  GetAssetItemsPrintQRCodeRes,
  AssetItemsPrintQRCodeReq,
  AssetItemsServiceInfo,
  AssetItemsServicePmCalRequest,
  AssetItemsServicePmCalResponse,
  AssetItemsSearchPmCalRequest,
  AssetItemsReportPmCalRequest,
  AssetItemsSearchPmCalResponse,
  AssetItemsSearchRepairRequest,
  AssetItemsSearchRepairResponse,
  AssetItemsRepairRecordRequest,
  RepairAssetHistoryViewRequest,
  AssetReportPMRepairUploadReq,
  AssetItemsPmCalPlanActionRequest,
} from "@/services/model/asset.model";
import { Option, ServerPaginationRes, ServerResponse, FileUploadRes, FileUploadImageRes } from "@/services/model/common.model";
import { AxiosResponse } from "axios";
import { useNotification } from "@/stores/notification.store";

export const useAssetService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getAssetTypeOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/AssetType/Options",
    });
  }

  async function getAssetCategoryOption(): Promise<AxiosResponse<ServerResponse<Option[]>>> {
    return await http.request({
      method: "get",
      url: "api/AssetCategory/Options",
    });
  }

  async function getList(criteria: GetAssetListReq): Promise<AxiosResponse<ServerPaginationRes<GetAssetListRes>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems/List",
      data: criteria,
    });
  }

  async function getListByModel(criteria: GetAssetListRes): Promise<AxiosResponse<ServerPaginationRes<GetAssetByModelRes>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems/ListByModel",
      data: criteria,
    });
  }

  async function getAssetItemById(id: string): Promise<AxiosResponse<ServerResponse<AssetItem>>> {
    return await http.request({
      method: "get",
      url: `api/AssetItems/${id}`,
    });
  }

  async function isMapProduct(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/AssetItems/IsMapProduct/${id}`,
    });
  }

  async function create(payload: AssetItem): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems",
      data: payload,
    });
  }

  async function update(payload: AssetItem): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/AssetItems",
      data: payload,
    });
  }

  async function deleteAssetItemById(id: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/AssetItems/${id}`,
    });
  }

  async function getCategoryList(payload): Promise<AxiosResponse<ServerResponse<any>>> {
    return (
      await http.request({
        method: "post",
        url: "api/AssetCategory/list_category",
        data: payload,
      })
    ).data;
  }

  async function searchProductAsset(criteria: SearchProductAssetReq): Promise<AxiosResponse<ServerPaginationRes<SearchProductAssetRes>>> {
    return await http.request({
      method: "post",
      url: "/api/assetitems/search_product_asset",
      data: criteria,
    });
  }

  async function downloadReport(criteria: GetAssetListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/assetitems/downloadreport`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadDetailReport(criteria: GetAssetListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/assetitems/downloadassetdetailreport`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function getFloorOptions(): Promise<AxiosResponse> {
    return http.request({
      method: "get",
      url: "api/assetitems/floor",
    });
  }

  async function exportData(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/AssetItems/ExportData/${id}`,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function uploadData(file: File): Promise<AxiosResponse<ServerResponse<FileUploadRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/AssetItems/UploadData", formData);
  }

  async function downloadTemplate() {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/AssetItems/Template`,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function submitData(file: File): Promise<AxiosResponse<ServerResponse<any>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/AssetItems/SubmitDataUpload", formData);
  }

  async function submitDataWithUuid(payload: AssetSubmitDataReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/AssetItems/SubmitData",
      data: payload,
    });
  }

  async function uploadImage(file: File): Promise<AxiosResponse<ServerResponse<FileUploadImageRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/assetitems/UploadImage", formData);
  }

  async function uploadAssetImage(file: File): Promise<AxiosResponse<ServerResponse<FileUploadImageRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/assetitems/upload-asset-images", formData);
  }

  async function downloadImage(id: string): Promise<any> {
    try {
      const response = await http.request({
        method: "get",
        url: `api/assetitems/download/${id}`,
        responseType: "blob",
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  async function downloadAssetImage(id: string): Promise<any> {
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

  /** asset item pool and tag */

  async function getPoolAndTagList(criteria: GetAssetPoolAndTagListRes): Promise<AxiosResponse<ServerPaginationRes<GetAssetPoolAndTagListRes>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems/pool-tag/search",
      data: criteria,
    });
  }

  async function updatePool(criteria: AssetPoolRequest): Promise<AxiosResponse<ServerResponse<AssetPoolResponse>>> {
    return await http.request({
      method: "put",
      url: "api/AssetItems/pool",
      data: criteria,
    });
  }

  async function getTagAssetItems(id: string[]): Promise<AxiosResponse<ServerResponse<AssetItemTag[]>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems/tag/asset-tag",
      data: { asset_items_uuid: id },
    });
  }

  async function updateTagAssetItems(dto: AssetTagsRequest): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/AssetItems/tag",
      data: dto,
    });
  }

  async function createTag(dto: TagRequest): Promise<AxiosResponse<ServerResponse<TagResponse>>> {
    return await http.request({
      method: "post",
      url: "api/AssetItems/tag",
      data: dto,
    });
  }

  async function deleteTag(dto: Tags): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "delete",
      url: `api/AssetItems/tag/${dto?.id}`,
      data: dto,
    });
  }

  /** end asset item pool and tag */

  /** asset items print qr code */

  async function searchAssetPrintQRCode(criteria: GetAssetListReq): Promise<AxiosResponse<ServerPaginationRes<GetAssetItemsPrintQRCodeRes>>> {
    return await http.request({
      method: "post",
      url: "/api/assetitems/asset-print-qr-code/search",
      data: criteria,
    });
  }

  async function downloadPdfQRCode(data: AssetItemsPrintQRCodeReq): Promise<any> {
    try {
      const response = await http.request({
        method: "post",
        url: `api/assetitems/asset-print-qr-code/download`,
        responseType: "blob",
        data: data,
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  /** asset items print qr code */

  /** asset item service pm/cal, repair */

  async function CheckExistsItem(code: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/AssetItems/check-exists/${code}`,
    });
  }

  async function GetAssetItemServiceByAssetUuid(uuid: string): Promise<AxiosResponse<ServerResponse<AssetItemsServiceInfo>>> {
    return await http.request({
      method: "get",
      url: `api/AssetItems/services/item/${uuid}`,
    });
  }

  async function requestPmCal(dto: AssetItemsServicePmCalRequest): Promise<AxiosResponse<ServerResponse<AssetItemsServicePmCalResponse>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal",
      data: dto,
    });
  }

  async function requestRepair(form: FormData): Promise<AxiosResponse<ServerResponse<AssetItemsServicePmCalResponse>>> {
    return await http.postForm("api/repair-asset", form, { timeout: 100000 });
  }

  async function searchPmCal(dto: AssetItemsSearchPmCalRequest): Promise<AxiosResponse<ServerResponse<AssetItemsSearchPmCalResponse>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/history/search",
      data: dto,
    });
  }

  async function searchPmCalPlanAction(dto: AssetItemsPmCalPlanActionRequest): Promise<AxiosResponse<ServerResponse<AssetItemsSearchPmCalResponse>>> {
    return await http.request({
      method: "post",
      url: "api/pm-cal/history/plan-action/search",
      data: dto,
    });
  }

  async function downloadPmCalReport(criteria: AssetItemsReportPmCalRequest) {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/pm-cal/history/report-file`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function searchRepair(dto: AssetItemsSearchRepairRequest): Promise<AxiosResponse<ServerResponse<AssetItemsSearchRepairResponse>>> {
    return await http.request({
      method: "post",
      url: "api/repair-asset/history/search",
      data: dto,
    });
  }

  async function getRepair(uuid: string): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "get",
      url: `api/repair-asset/history/${uuid}`,
    });
  }

  async function downloadRepairReport(uuid: string) {
    try {
      const response = await http.request({
        method: "get",
        url: `api/Files/download/${uuid}`,
        responseType: "blob",
      });
      createDownloadLink(response);
    } catch (err) {
      throw err;
    }
  }

  async function uploadRepairImage(file: File): Promise<AxiosResponse<ServerResponse<FileUploadImageRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/repair-asset/history/upload-file", formData);
  }

  async function updateRecordRepair(payload: AssetItemsRepairRecordRequest): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/repair-asset/history/",
      data: payload,
    });
  }

  async function searchRepairAssetHistoryView(
    dto: RepairAssetHistoryViewRequest
  ): Promise<AxiosResponse<ServerResponse<AssetItemsSearchRepairResponse>>> {
    return await http.request({
      method: "post",
      url: "api/repair-asset/history/view/search",
      data: dto,
    });
  }

  async function downloadRepairHistoryDetailReport(criteria: RepairAssetHistoryViewRequest): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/repair-asset/download-repair-history-report`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function downloadReportAssetPoolTag(criteria: GetAssetPoolAndTagListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/AssetItems/pool-tag/download-pool-tag-report`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }
  async function downloadReportPmRepairTemp(criteria: AssetReportPMRepairUploadReq): Promise<any> {
    try {
      const response = await http.request({
        method: "post",
        url: `api/AssetItems/report/pm-repair/download`,
        responseType: "blob",
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      throw err;
    }
  }

  /** end asset item service pm/cal, repair */

  return {
    getAssetCategoryOption,
    getAssetTypeOption,
    getList,
    getListByModel,
    getAssetItemById,
    create,
    update,
    deleteAssetItemById,
    getCategoryList,
    searchProductAsset,
    downloadReport,
    downloadDetailReport,
    isMapProduct,
    getFloorOptions,
    uploadData,
    downloadTemplate,
    submitData,
    submitDataWithUuid,
    exportData,
    uploadImage,
    uploadAssetImage,
    downloadImage,
    downloadAssetImage,
    getPoolAndTagList,
    updatePool,
    getTagAssetItems,
    updateTagAssetItems,
    createTag,
    deleteTag,
    searchAssetPrintQRCode,
    downloadPdfQRCode,

    CheckExistsItem,
    GetAssetItemServiceByAssetUuid,
    requestPmCal,
    requestRepair,
    searchPmCal,
    searchPmCalPlanAction,
    downloadPmCalReport,
    searchRepair,
    downloadRepairReport,
    uploadRepairImage,
    updateRecordRepair,
    getRepair,
    searchRepairAssetHistoryView,
    downloadRepairHistoryDetailReport,
    downloadReportAssetPoolTag,
    downloadReportPmRepairTemp,
  };
};
