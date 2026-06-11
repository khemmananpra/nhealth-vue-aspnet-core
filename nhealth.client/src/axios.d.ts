import axios from "axios";
import { ResponseViewModel } from "@/model";

declare module "axios" {
  interface RequestConfig extends AxiosRequestConfig {
    load?: boolean;
    popupError?: boolean;
    loadingText?: String;
  }

  // export interface AxiosInstance {
  //   request<T = any>(config: RequestConfig): Promise<ResponseViewModel<T>>;
  //   get<T = any>(url: string, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  //   delete<T = any>(url: string, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  //   head<T = any>(url: string, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  //   post<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  //   put<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  //   patch<T = any>(url: string, data?: any, config?: RequestConfig): Promise<ResponseViewModel<T>>;
  // }
}
