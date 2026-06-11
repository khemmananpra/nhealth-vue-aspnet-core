import axios, { AxiosRequestConfig, AxiosResponse, AxiosTransformer, RequestConfig } from "axios";
import utils from "@/utils";
import { Constant } from "@/utils/constant";
import { store } from "@/stores";
import { BaseViewModel, ResponseViewModel } from "@/model";
import moment from "moment";

const DELAY = 100;
let AUTHENTICATE = false;

export const dynamicOriginUrl = () => {
  if (import.meta.env.VITE_DYNAMIC_ORIGIN === "true") {
    return window.location.origin;
  } else {
    return import.meta.env.VITE_API_URL;
  }
};

export const customTransformer = (data: any): any => {
  if (data instanceof Date) {
    return moment(data).format("YYYY-MM-DDTHH:mm:ss");
  }
  if (Array.isArray(data)) {
    return data.map(customTransformer);
  }
  if (typeof data === "object" && data !== null) {
    if (data instanceof FormData) return data;

    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => {
        if (key === "condition") return [key, conditionTransform(value)];
        return [key, customTransformer(value)];
      })
    );
  }
  return data;
};

const conditionTransform = (data: any) => {
  if (typeof data === "object" && data !== null) {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => {
        if (value === "") return [key, null];
        else if (value instanceof Date) return [key, moment(value).format("YYYY-MM-DD")];
        else return [key, value];
      })
    );
  } else {
    return data;
  }
};

axios.interceptors.request.use(
  async (config: RequestConfig) => {
    const token = localStorage.getItem(Constant.STORAGE_KEY_TOKEN);

    AUTHENTICATE = config.url === "auth/login";

    config.url = `${dynamicOriginUrl()}/${config.url}`;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // debugger;
    config.transformRequest = [customTransformer, ...(axios.defaults.transformRequest as AxiosTransformer[])];

    if (!!config?.data?.order && Object.keys(config.data.order).length !== 0)
      config.data.order = Object.keys(config.data.order).map((k) => ({
        [k]: config.data.order[k],
      }));

    // if (!!config?.load || config?.load === undefined) utils.loadingScreen(true, config?.loadingText);
    return config;
  },
  (error) => {
    return sleep(DELAY).then(() => {
      if ((!!error?.config?.popupError || error?.config?.popupError === undefined) && store.state.isPopupMsg)
        utils.swalMsg.error(error?.response?.data?.message || "This request has been error.");

      // utils.loadingScreen(false);
      return Promise.reject(error);
    });
  }
);

axios.interceptors.response.use(
  async <T = any>(response: AxiosResponse<ResponseViewModel<T>>) => {
    // debugger;

    if (response?.config?.responseType === "blob") {
      return sleep(DELAY).then(() => {
        // utils.loadingScreen(false);
        return response;
      });
    }

    if (response?.data && typeof response?.data === "object") {
      response.data.statusCode = response.status;
      if ([200, 201].includes(response?.data?.statusCode)) response.data.result = true;
      else response.data.result = false;
    }

    // debugger;
    return sleep(DELAY).then(() => {
      // utils.loadingScreen(false);
      if (AUTHENTICATE) {
        return { ...response.data, ...response.headers };
      } else {
        return response.data;
      }
    });
  },
  (error) => {
    // debugger;
    error = {
      ...error,
      response: {
        data: {
          result: false,
          message: error.message,
          data: null,
          dataList: null,
          statusCode: error?.response?.status,
          ...error?.response?.data,
        },
      },
    };
    if (error.response.data.status === 401 || error.response.data.statusCode === 401) {
      utils.loadingScreen(false);
      window.location.replace("/login?expire=1");
      localStorage.clear();
      return;
    } else {
      return sleep(DELAY).then(() => {
        if ((!!error?.config?.popupError || error?.config?.popupError === undefined) && store.state.isPopupMsg)
          utils.swalMsg.error(error?.response?.data?.message || "This request has been error.");

        // utils.loadingScreen(false);
        return error.response.data;
      });
    }
  }
);

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const withFileUpload = () => {
  return {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  };
};

export const getImage = async (path: string, config?: AxiosRequestConfig) => {
  const response = await axios.get(`${path}`, Object.assign(config, { responseType: "blob" }));

  if (response.status == 200) {
    // const b64 = btoa(String.fromCharCode(...new Uint8Array(response.data)));
    const imgData = URL.createObjectURL(response.data);
    // const imgData = 'data:' + response.headers['content-type'] + ';base64,' + b64;

    return imgData;
  } else {
    return null;
  }
};

export const getDownloadfile = async (
  url: string,
  params: any = {},
  config: AxiosRequestConfig = {},
  fnc: { successFnc?: Function; errorFnc?: Function } = {
    successFnc: () => {},
    errorFnc: () => {},
  }
) => {
  axios
    .get(url, {
      params,
      ...config,
      responseType: "blob",
      validateStatus: (s) => s <= 500,
      headers: {
        "Content-Type": "application/json",
      },
    })
    .then(async (response: AxiosResponse) => {
      if (response.status !== 200) {
        const error = JSON.parse(await response.data.text());
        utils.swalMsg.error(error?.message || "This operation has been error.");

        if (fnc.errorFnc) fnc.errorFnc(response);
      } else {
        // debugger;
        let fileName = "download";
        try {
          // let file = response.headers["content-disposition"].split("filename=")[1];
          let file = String(String(response.headers["content-disposition"].split(";")[1]).trim()).split("filename=")[1];
          fileName = file.replace(/['"]+/g, "");
        } catch (e) {
          if (response.data?.type === "application/pdf") {
            fileName = "download.pdf";
          } else if (response.data?.type === "application/csv") {
            fileName = "download.csv";
          } else if (response.data?.type === "text/plain") {
            fileName = "download.txt";
          }
        }

        if (fnc.successFnc) fnc.successFnc(response);

        if (response?.data) {
          if (response?.data.size > 0) {
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
          } else {
            utils.swalMsg.warn("No data to export" || "This operation has been error.");
          }
        }
      }
    })
    .catch((error) => {});
};

export default axios;
