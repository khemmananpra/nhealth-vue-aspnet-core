import { customTransformer } from "@/services/httpServices";
import { useUserStore } from "@/stores/user.store";
import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import fileDownload from "js-file-download";
import moment from "moment/moment";
import { useRouter } from "vue-router";

function onRequestFulfilled(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
  const userStore = useUserStore();
  if (userStore.token.value) {
    config.headers.Authorization = `Bearer ${userStore.token.value}`
  }

  config.headers = config.headers || {};
  if (config.headers["Content-Type"] == undefined) {
    config.headers["Content-Type"] = 'application/json'
  }
  if (config.headers["X-Time-Zone"] == undefined) {
    config.headers["X-Time-Zone"] = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }

  if (Array.isArray(config.transformRequest)) {
    config.transformRequest.push(customTransformer)
  } else {
    config.transformRequest = [
      customTransformer,
    ]
  }

  return config
}

function onRequestError(error: Error) {
  return error;
}

function onResponseFulfilled(response: AxiosResponse<any>): AxiosResponse<any> {
  return response;
}


export const useHttp = () => {
  const router = useRouter();

  const dynamicOriginUrl = () => {
    if (import.meta.env.VITE_DYNAMIC_ORIGIN === "true") {
      return window.location.origin;
    } else {
      return import.meta.env.VITE_API_URL;
    }
  };

  const http = axios.create({
    baseURL: dynamicOriginUrl(),
    timeout: 30000,
    validateStatus: (status) => {
      return status < 300;
    }
  })

  function onResponseError(error: Error) {
    if (error instanceof AxiosError) {
      const apiError: AxiosError<any> = error;
      if (apiError.response?.status === 401) {
        void router.push({ name: 'login' })
      } else {
        throw error;
      }
    } else {
      throw error;
    }
  }


  http.interceptors.request.use(onRequestFulfilled, onRequestError)
  http.interceptors.response.use(onResponseFulfilled, onResponseError);

  function createDownloadLink(response: AxiosResponse) {
    let filename = `download-${moment().format('YYYYMMDDHHmmss')}`;
    if (response.headers['content-disposition']) {
      filename = response.headers["content-disposition"].split(";")[1].trim().split('filename=')[1];
      filename = filename.replace(/['"]+/g, "");
    }

    fileDownload(response.data, filename)
  }

  function openPreview(response: AxiosResponse) {
    const contentType = response.headers["content-type"] || "application/pdf";

    // Create a blob object with the dynamic content type
    const blob = new Blob([response.data], { type: contentType });

    // Generate a URL for the blob and open it
    const url = window.URL.createObjectURL(blob);
    window.open(url);
  }

  return {
    http,
    createDownloadLink,
    openPreview
  }
}