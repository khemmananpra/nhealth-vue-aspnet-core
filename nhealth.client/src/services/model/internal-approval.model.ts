// get list

export type InternalApprovalSearchReq = {
  approval_type?: string | null;
  role_id?: number | null;
};

export type InternalApprovalSearchRes = {
  uuid?: string;
  approval_type?: string;
  total_sequence?: number;
  updated_by?: string;
  updated_date?: Date;
  created_date?: Date;
};

export type InternalApproval = {
  approval_type?: string | null;
  role_id?: number;
  approval_sequence?: number | null;
  uuid?: string;
};

export type InternalApprovalReq = {
  source?: InternalApproval[] | null;
};
export type ApproveRentRes = {
  order_code?: string | null;
  customer_info?: CustomerInformation | null;
  role_name?: string | null;
  status?: string | null;
  approved_date?: Date;
  reason?: string | null;
  assets?: ItemApprovalRentDetail[] | null;
};
export type ItemApprovalRentDetail = {
  asset_order_details_uuid?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  department_name?: string | null;
  rental_plan?: string | null;
  order_qty?: number | null;
  qty?: number | null;
  unit_price?: number | null;
  total_price?: number | null;
  remark?: string | null;
  rental_option?: string | null;
};
export type CustomerInformation = {
  hospital_name?: string | null;
  contract_name?: string | null;
  street_address?: string | null;
  sub_district?: string | null;
  city?: string | null;
  state?: string | null;
  zip_code?: string | null;
  tel_no?: string | null;
};
export type ApprovalRentApproveReq = {
  approve_rent_detail_uuid?: string | null;
  reason?: string | null;
  assets?: ApprovalAsset[] | null;
};
export type ApprovalRentRejectReq = {
  approve_rent_detail_uuid?: string | null;
  reason?: string | null;
  assets?: ApprovalAsset[] | null;
};
export type ApprovalAsset = {
  asset_order_details_uuid?: string | null;
  remark?: string | null;
};
export type RentApprovalRes = {
  role_type?: string | null;
  approved_by?: string | null;
  approved_date?: Date | null;
  city?: string | null;
  contract_name?: string | null;
  items?: RentassetList[] | null;
  order_code?: string | null;
  reason?: string | null;
  role_name?: string | null;
  state?: string | null;
  status?: string | null;
  sub_district?: string | null;
  tel_no?: string | null;
  zip_code?: string | null;
  hospital_name?: string | null;
  order_detail_uuid?: string | null;
  status_tran?: string | null;
  order_tran_uuid?: string | null;
};
export type RentassetList = {
  approve_rent_tran_detail_uuid?: string;
  approve_rent_tran_uuid?: string;
  asset_item_uuid?: string;
  brand_name_en?: string;
  department_name?: string;
  end_date?: Date;
  model_name?: string;
  order_qty?: number | null;
  remark?: string;
  rental_option?: string;
  rental_plan?: string;
  sales_type?: string;
  serial_no?: string;
  start_date?: Date;
  street_address?: string;
  total_price?: number | null;
  unit_price?: number | null;
  status?: string | null;
};
export type RentApprovalSearchReq = {
  status?: string;
  department_name?: string;
  role_type?: string;
  order_code?: string;
};

export type RentApproveReq = {
  order_tran_uuid?: string | null;
  order_detail_uuid?: string | null;
  reason?: string;
  items?: RentassetList[] | null;
};
export type RentRejectReq = {
  order_tran_uuid?: string | null;
  order_detail_uuid?: string | null;
  reason?: string;
  items?: RentassetList[] | null;
};
