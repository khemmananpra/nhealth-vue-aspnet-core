import { useHttp } from "@/services/http.service";
import { FileUploadImageRes, FileUploadRes, ServerPaginationRes, ServerResponse } from "@/services/model/common.model";
import { GetProductListReq, GetProductListRes, Product, ProductSubmitDataReq } from "@/services/model/product.model";
import { useNotification } from "@/stores/notification.store";
import { AxiosResponse } from "axios";

export const useProductService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification();

  async function getList(criteria: GetProductListReq): Promise<AxiosResponse<ServerPaginationRes<GetProductListRes>>> {
    return await http.request({
      method: "post",
      url: "api/Products/List",
      data: criteria
    });
  }

  async function getById(id: string): Promise<AxiosResponse<ServerResponse<Product>>> {
    return await http.request({
      method: "get",
      url: `api/Products/${id}`
    });
  }

  async function create(payload: Product): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "post",
      url: `api/Products`,
      data: payload
    });
  }

  async function update(payload: Product): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: `api/Products`,
      data: payload
    });
  }

  async function deleteById(id: string): Promise<AxiosResponse<any>> {
    return await http.request({
      method: "delete",
      url: `api/Products/${id}`
    });
  }

  async function uploadImage(file: File): Promise<AxiosResponse<ServerResponse<FileUploadImageRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/Products/UploadImage", formData);
  }

  async function uploadProductImage(file: File): Promise<AxiosResponse<ServerResponse<FileUploadImageRes>>> {
    const formData = new FormData();
    formData.append("files", file);
    return await http.postForm("api/Products/upload-product-images", formData);
  }

  // async function downloadImage(param: { file_path: string, file_name: string, content_type: string }) {
  //   try {
  //     const response = await http.request({
  //       method: "get",
  //       url: "api/Products/DownloadImage",
  //       params: param
  //     });

  //     createDownloadLink(response);
  //   } catch (err) {
  //     notification.error({ error: err });
  //   }
  // }
  async function downloadImage(id: string): Promise<any> {
    try {
      const response = await http.request({
        method: "get",
        url: `api/Products/download/${id}`,
        responseType: "blob"
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  async function uploadData(form: FormData): Promise<AxiosResponse<ServerResponse<FileUploadRes>>> {

    return await http.postForm("api/Products/UploadData", form);
  }

  async function exportData(id: string): Promise<void> {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/Products/ExportData/${id}`
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function downloadReport(criteria: GetProductListReq): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        responseType: "blob",
        url: `api/Products/downloadreport`,
        data: criteria,
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }  

  async function downloadTemplate() {
    try {
      const response = await http.request({
        method: "get",
        responseType: "blob",
        url: `api/Products/Template`
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  async function submitData(payload: ProductSubmitDataReq): Promise<AxiosResponse<ServerResponse<any>>> {
    return await http.request({
      method: "put",
      url: "api/Products/SubmitData",
      data: payload
    });
  }

  async function downloadProductImage(id: string): Promise<any> {
    try {
      const response = await http.request({
        method: "get",
        url: `api/files/download/${id}`,
        responseType: "blob"
      });
      return URL.createObjectURL(response.data);
    } catch (err) {
      throw err;
    }
  }

  return {
    getList,
    getById,
    create,
    update,
    deleteById,
    uploadImage,
    uploadProductImage,
    downloadImage,
    uploadData,
    exportData,
    downloadTemplate,
    submitData,
    downloadProductImage,
    downloadReport,
  };
};