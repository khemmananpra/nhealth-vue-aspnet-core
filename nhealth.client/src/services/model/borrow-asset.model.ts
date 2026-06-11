export type GetBorrowAssetListReq = {
  from_date_start?: string | Date | null;
  from_date_end?: string | Date | null;
  to_date_start?: string | Date | null;
  to_date_end?: string | Date | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  department_id?: string | null;
  sub_department_id?: string | null;
  request_no?: string | null;
  borrow_status?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  reason?: string | null;
};

export type  GetBookingTimeSlotListReq = {
  from_date?: string | Date | null;
  to_date?: string | Date | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  department_id?: string | null;
  sub_department_id?: string | null;
  request_no?: string | null;
  borrow_status?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  reason?: string | null;
};


export type GetBorrowAssetListRes = {
  trans_uuid?: string | null;
  request_no?: string | null;
  model_uuid?: string | null;
  model_name?: string | null;
  brand_uuid?: string | null;
  brand_name?: string | null;
  asset_type_uuid?: string | null;
  asset_type_code?: string | null;
  asset_type_name?: string | null;
  category_uuid?: string | null;
  category_name?: string | null;
  department_uuid?: string | null;
  department_name?: string | null;
  sub_department_uuid?: string | null;
  sub_department_name?: string | null;
  booking_qty?: number | null;
  contract_name?: string | null;
  contract_tel_no?: string | null;
  booking_remark?: string | null;
  booking_date_from?: Date | null;
  booking_date_to?: Date | null;
  borrow_status?: string | null;
  reserve_date?: Date | null;
  delivery_by?: string | null;
  delivery_date?: Date | null;
  receiver?: string | null;
  receive_date?: Date | null;
  delivery_qty?: number | null;
  return_qty?: number | null;
  booking_user?: string | null;
  status?: string | null;
  delivery_reason?: string | null;
  delivery_signature?: string | null;
  receive_signature?: string | null;
  selected?: boolean;
  return_signature?: string | null;
  warehouse_signature?: string | null;
  return_reason?: string | null;
  status_detail?: string | null;
  trans_detail_uuid?: string | null;
  nsmart_item_code?: string | null;
  item_no?: string | null;
  updated_by?: string | null;
};

export type BorrowMappingAssetReq = {
  asset_type_id?: string | null;
  category_id?: string | null;
  department_id?: string | null;
  sub_department_id?: string | null;
  brand_id?: string | null;
  model_id?: string | null;
};

export type BorrowAssetUuidReq = {
  uuid?: string;
};

export type GetAvaliableAssetReq = {
  trans_uuid?: string | null;
  asset_code?: string | null;
  serial_no?: string | null;
  tag_name?: string | null;
};

export type GetAvaliableAssetNsmartReq = {
  nsmart_item_code?: string | null;
  request_no?: string | null;
  value_scan?: string;
};

export type GetAvaliableAssetRes = {
  trans_uuid?: string | null;
  asset_code?: string | null;
  serial_no?: string | null;
  tag_name?: string | null;
  qc_pass?: string | null;
  model_name?: string | null;
  brand_name?: string | null;
  item_no?: string | null;
  asset_type_name?: string | null;
  category_name?: string | null;
};

export type AssetInfo = {
  qc_pass?: string | null;
  model_name?: string | null;
  brand_name?: string | null;
  item_no?: string | null;
  asset_type_name?: string | null;
  category_name?: string | null;
  asset_code?: string | null;
  serial_no?: string | null;
};

export type BorrowTransaction = {
  trans_uuid?: string | null;
  delivery_reason?: string | null;
  assets?: any[];
};

export type BorrowTransactionDetailWithAssetRes = {
  trans_uuid?: string | null;
  request_no?: string | null;
  model_uuid?: string | null;
  model_name?: string | null;
  brand_uuid?: string | null;
  brand_name?: string | null;
  asset_type_uuid?: string | null;
  asset_type_code?: string | null;
  asset_type_name?: string | null;
  category_uuid?: string | null;
  category_name?: string | null;
  department_uuid?: string | null;
  department_name?: string | null;
  sub_department_uuid?: string | null;
  sub_department_name?: string | null;
  booking_qty?: number | null;
  contract_name?: string | null;
  contract_tel_no?: string | null;
  booking_remark?: string | null;
  booking_date_from?: Date | null;
  booking_date_to?: Date | null;
  borrow_status?: string | null;
  reserve_date?: Date | null;
  delivery_by?: string | null;
  delivery_date?: Date | null;
  receiver?: string | null;
  receive_date?: Date | null;
  delivery_qty?: number | null;
  return_qty?: number | null;
  booking_user?: string | null;
  borrow_trans_details?: any[];
  status?: string | null;
  updated_date: string | null;
  updated_by: string | null;
};

export type borrowRejectReq = {
  trans_uuid?: string | null;
  delivery_reason?: string | null;
};
export type borrowReceiveReq = {
  trans_uuid?: string | null;
  delivery_signature?: string | null;
  receive_signature?: string | null;
};
export type borrowReturnReq = {
  trans_uuid?: string | null;
  return_signature?: string | null;
  warehouse_signature?: string | null;
  borrow_trans_details_return?: borrowTranDetail[];
};
export type borrowTranDetail = {
  booking_date_to?: Date | null;
  trans_detail_uuid?: string | null;
  return_reason?: string | null;
  status?: string | null;
};

export type BorrowDelayCriteriaRequest = {
  asset_uuid?: string | null;
  trans_detail_uuid?: string | null; 
};

export type BorrowDelayResponse = {
  id?: number;
  change_date_from?: Date | null;
  change_date_to?: Date | null;
  remark?: string | null;
  updated_date?: Date | null;
  updated_by?: string | null; 
};

export type GetNotAvaliableAssetWithQRReq = {
  nsmart_item_code?: string | null;
  request_no?: string | null;
  value_scan?: string;
};