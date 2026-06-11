import { GetImageReq } from "@/services/model/common.model";
import { useNotification } from "@/stores/notification.store";
import { useHttp } from "./http.service";

export const useCommonService = () => {
  const { http, createDownloadLink } = useHttp();
  const notification = useNotification()

  async function getImage(uuid: GetImageReq | string): Promise<string> {
    const response = await http.request({
      method: "get",
      url: `api/Files/download/${uuid}`,
      responseType: "blob"
    });
    return URL.createObjectURL(response.data);
  }

  async function downloadFile(payload: Record<string, any>): Promise<void> {
    try {
      const response = await http.request({
        method: "post",
        url: "/api/Files/download",
        responseType: "blob",
        data: payload
      });

      createDownloadLink(response);
    } catch (err) {
      notification.error({ error: err });
    }
  }

  return {
    getImage,
    downloadFile
  };
};
