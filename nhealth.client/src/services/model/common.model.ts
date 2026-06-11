export type ServerResponse<T> = {
  code: number;
  data: T;
  message?: string | string[];
};

export type ServerPaginationRes<T> = {
  code: number;
  data: T[];
  message?: string;
  page_index: number;
  page_size: number;
  page_accumulate?: string;
  total_row: number;
};

export type GetImageReq = {
  uuid?: string;
};

export type Option = {
  code?: string | number;
  name?: string;
  key?: string;
  risk_level?: string;
  disabled?: boolean;
};

export type PagingNew = {
  page_size?: 10;
  page_index?: 1;
  total_records: 100;
};
// file upload

export type FileUploadImageRes = {
  file_result?: FileUploadImageResItem[];
};

export type FileUploadImageResItem = {
  file_path?: string;
  file_name?: string;
  content_type?: string;
  uuid?: string;
  updated_date?: string;
  updated_by?: string;
  detail?: string;
  file_size?: number;
  result?: boolean;
  def_image?: string;
};

export type FileUploadRes = {
  file_result?:
    | {
        total_data?: number;
        success?: number;
        fail?: number;
        excel_fail?: any[];
        file_path?: string;
        file_name?: string;
        file_size?: number;
        file_folder?: string;
        file_extension?: string;
      }[]
    | any;
  job?: string;
};
