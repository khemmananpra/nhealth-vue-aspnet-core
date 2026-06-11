// get hospital register

export type HospitalRegisterRes = {
  attachment?: any[];
  city?: string;
  hospital_name?: string;
  hospital_name_th?: string;
  company_name?: string;
  state?: string;
  street_address?: string;
  sub_district?: string;
  tel_no?: string;
  uuid?: string;
  zip_code?: string;
  notification_return_date?: number;
  customer_code?: string;
  file_result?: {
    file_path?: string;
    file_name?: string;
    content_type?: string;
    uuid?: string;
    updated_date?: Date;
    updated_by?: string;
    detail?: string;
    file_size?: number;
    result?: boolean;
  }[];
  network_group?: {active?:NetworkGroupRes[], inactive?:NetworkGroupRes[]} | null;
};

export type NetworkGroupRes = {
  group_name?: string;
  remark?: string;
  uuid?: string;
};
