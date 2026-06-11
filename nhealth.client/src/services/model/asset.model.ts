// get list

export type GetAssetListReq = {
  code?: string | null;
  item_no?: string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  ecri_code?: string | null;
  asset_status?: string | null;
};

export type GetAssetListRes = {
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  ecri_code?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  qty?: string | null;
  item_no?: string | null;
  code?: string | null;
  serial_no?: string | null;
  asset_status?: string | null;
  bu_id?: string | null;
  department_id?: string | null;
  building_id?: string | null;
  floor?: string | null;
  room?: string | null;
  sku_no?: string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  status_name?: string | null;
  sub_department_name?: string | null;
  asset_name?: string | null;
};

// get list by model

export type GetAssetByModelRes = {
  asset_status?: string | null;
  asset_type_name_en?: string | null;
  building_name?: string | null;
  category_name_en?: string | null;
  ecri_code?: string | null;
  serial_no?: string | null;
  uuid?: string | null;
  status?: string | null;
};

// get asset item by id

export type AssetItem = {
  uuid?: string | null;
  code?: string | null;
  item_no?: string | null;
  asset_type_id?: number | null;
  category_id?: number | null;
  asset_status?: string | null;
  sku?: string | null;
  brand_id?: number | null;
  model_id?: number | null;
  serial_no?: string | null;
  warranty_period?: number | null;
  warranty_start_date?: Date | null;
  warranty_end_date?: Date | null;
  warranty_pm?: string | null;
  warranty_cal?: string | null;
  bu_id?: number | null;
  department_id?: number | null;
  building_id?: number | null;
  floor?: string | null;
  room?: string | null;
  personal_in_charge?: string | null;
  phone_no?: string | null;
  power_consumption?: string | null;
  classification?: string | null;
  estimated_use_life?: string | null;
  pm_period?: number | null;
  cal_period?: number | null;
  pm_engineer_team?: string | null;
  cal_engineer_team?: string | null;
  vendor_pm?: string | null;
  vendor_cal?: string | null;
  tor?: string | null;
  purchase_date?: Date | null;
  receive_date?: Date | null;
  registeration_date?: Date | null;
  price?: number | null;
  supplier?: string | null;
  ownership?: string | null;
  po_no?: string | null;
  contract_no?: string | null;
  invoice_no?: string | null;
  document_no?: string | null;
  manufacturing_country?: string | null;
  remark?: string;
  approved_by?: string | null;
  revenue_per_month?: number | null;
  demo_start_date?: Date | null;
  demo_end_date?: Date | null;
  asset_status_internal_id?: number | null;
  sub_department_id?: number | null;

  // for reserve
  reserve_department?: string | null;
  reserve_sub_department?: string | null;
  reserve_building?: string | null;
  reserve_floor?: string | null;
  reserve_room?: string | null;

  borrow_status?: string | null;
  asset_images?: AssetImage[];
  last_pm_date?: Date | null;
  last_cal_date?: Date | null;
  asset_name?: string | null;
  asset_id?: string | null;
};

export type AssetImage = {
  file_uuid?: string;
  def_image?: string;
  file_name?: string;
};
// search product asset

export type SearchProductAssetReq = {
  page_index?: number | null;
  page_size?: number | null;
  page_accumulate?: number | null;
  sort_by?: string | null;
  brand_id?: number | null;
  model_id?: number | null;
  product_type?: number | null;
  product_category?: number | null;
  sku_no?: string | null;
  sku_detail_uuid?: string | null;
};

export type SearchProductAssetRes = {
  asset_item_uuid: string;
  item_code: string;
  item_no: string;
  serial_no: string;
  sku_no: string;
  status: string;
};

export type AssetSubmitDataReq = {
  uuid?: string;
};

//search asset items pool and tag
export type GetAssetPoolAndTagListReq = {
  tag_name?: string | null;
  tag_id?: string | null;
  asset_pool?: string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
};

export type GetAssetPoolAndTagListRes = {
  asset_uuid?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  item_no?: string | null;
  code?: string | null;
  serial_no?: string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  asset_pool?: string | null;
  tag_name?: string | null;
  tag_id?: string | null;
  rental_status?: string | null;
  sku_no?: string | null;
  asset_status?: string | null;
};

// Asset Items Pool Update
export type AssetPoolRequest = {
  asset_pool?: string | null;
  asset_items_uuid?: string[] | null;
};

export type AssetPoolResponse = {
  asset_pool?: string | null;
  asset_items_uuid?: string | null;
  updated_date?: string | null;
  updated_by?: string | null;
};

// Asset Item Tag Update
export type AssetTagsRequest = {
  tags?: AssetItemTag[] | null;
  asset_items_uuid?: string[] | null;
};

export type TagRequest = {
  tag_name?: string | null;
};

export type TagResponse = {
  tag_name?: string | null;
  tag_id?: number | null;
  updated_date?: Date | null;
  updated_by?: string | null;
};

export type AssetItemTag = {
  tag_id?: number;
  tag_name?: string;
};

export type Tags = {
  id?: number;
  tag?: string;
};

/** Asset Items Print QR Code */

export type GetAssetItemsPrintQRCodeRes = {
  code?: string | null;
  item_no?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  created_by?: Date | null;
  uuid?: Date | null;
};

export type AssetItemsPrintQRCodeReq = {
  style?: number;
  data?: { code?: string | null; item_no?: string | null }[];
};

/** Asset Items Print QR Code */

/** Asset Item Service Pm/Cal */

export type AssetItemsServiceInfo = {
  request_name?: string | null;
  request_email?: string | null;
  request_position?: string | null;
  request_phone?: string | null;
  asset_uuid?: string | null;
  item_no?: string | null;
  code?: string | null;
  asset_name?: string | null;
  category_name_en?: string | null;
  asset_type_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  risk_level?: string | null;
  department_id?: number;
  department_name?: string | null;
  sub_department_id?: number;
  sub_department_name?: string | null;
  building_name?: string | null;
  floor?: string | null;
  room?: string | null;
  current_sub_department_id?: number;
  current_department_id?: number;
  current_building_name?: string | null;
  current_floor?: string | null;
  current_room?: string | null;
  warranty_start_date?: string | null;
  warranty_end_date?: string | null;
  in_warrantee?: string | null;
  hospital_name_en?: string | null;
  hospital_name_th?: string | null;
  hospital_code?: string | null;
  hospital_address?: string | null;
  image_uuid?: string;
  asset_id?: string | null;
};

export type AssetItemsServicePmCalRequest = {
  asset_uuid?: string | null;
  urgent_status?: string | null;
  request_type?: string | null;
  department_id?: number;
  request_phone?: string | null;
  request_channel?: string | null;
};

export type AssetItemsServicePmCalResponse = {
  ticket_id?: number;
  pm_cal_histpry_id?: number;
};

export type AssetItemsSearchPmCalRequest = {
  asset_uuid?: string;
} & {
  page_index?: number | null;
  page_size?: number | null;
  page_accumulate?: number | null;
};

export type AssetItemsPmCalPlanActionRequest = {
  asset_uuid?: string;
  action_plan?: string;
} & {
  page_index?: number | null;
  page_size?: number | null;
  page_accumulate?: number | null;
};

export type AssetItemsSearchPmCalResponse = {
  plan_date?: string;
  code?: string;
  action_plan?: string;
  pm_status?: string;
  pm_no?: string;
  cal_status?: string;
  cal_no?: string;
  status?: string;
  remark?: string;
  start_plan_date?: string;
  end_plan_date?: string;
}; 

export type AssetItemsPmCalPlanActionResponse = {
  plan_date?: string;
  work_order_no?: string;
  status?: string;
  remark?: string;
  files?: AssetItemsPmCalWorkOrderFileResponse | null;
};

export type AssetItemsPmCalWorkOrderFileResponse = {
  file_uuid?: string;
  file_name?: string;
};

export type AssetItemsReportPmCalRequest = {
  doc_no?: string;
  request_type?: string;
};

/** End Asset Service Pm/Cal */

/** Asset Item Service Prepair */

export type AssetItemsServiceRepairRequest = {
  asset_uuid?: string | null;
  repair_by?: string | null;
  repair_vendor_name?: string | null;
  urgent_status?: string | null;
  request_type?: string | null;
  department_id?: number;
  building_name?: string | null;
  floor?: string | null;
  room?: string | null;
  request_phone?: string | null;
  request_position?: string | null;
  contact_name?: string | null;
  contact_position?: string | null;
  contact_phone?: string | null;
  symptom?: string | null;
  request_channel?: string | null;
  files?: File[];
};

export type AssetItemsServiceRepairResponse = {
  ticket_id?: number;
  asset_repair_history_id?: number;
};

export type AssetItemsSearchRepairRequest = {
  asset_uuid?: string;
} & {
  page_index?: number | null;
  page_size?: number | null;
  page_accumulate?: number | null;
};

export type AssetItemsSearchRepairResponse = {
  uuid?: string | null;
  request_date?: Date | null;
  repair_vendor_name?: string | null;
  department_name?: string | null;
  symptom?: string | null;
  repair_status?: string | null;
  repair_cost?: number | null;
  file_uuid?: string | null;
  status?: string | null;
  remark?: string | null;
  serial_no?: string | null;
  building_name?: string | null;
  floor?: string | null;
  room?: string | null;
  asset_name?: string | null;
  code?: string | null;
  item_no?: string | null;
  request_type?: string | null;
  ticket_no?: string | null;
  repair_remark?: string | null;
  repair_date?: Date | null;
  asset_id?: string | null;
  closed_date?: Date | null;
  labor_cost?: string | number | null;
  spare_parts_cost?: string | number | null;
  outside_wages?: string | number | null;

  budget_year?: string | Date | null;
  receive_date?: string | Date | null;
  location_date_time?: string | Date | null;
  waiting_quotation?: string | Date | null;
  request_approve_date?: string | Date | null;
  receive_spare_part_date?: string | Date | null;
  result_repair?: string | null;
  result_repair_other?: string | null;
};

export type AssetItemsRepairRecordRequest = {
  uuid?: string;
  labor_cost?: number | null;
  spare_parts_cost?: number | null;
  outside_wages?: number | null;
  repair_status?: string | null;
  repair_remark?: string | null;
  repair_date?: Date | null;
  closed_date?: Date | null;
  file_uuid?: string | null;
  receive_date?: Date | null;
  location_date_time?: Date | null;
  waiting_quotation?: Date | null;
  request_approve_date?: Date | null;
  receive_spare_part_date?: Date | null;
  result_repair?: string | null;
  result_repair_other?: string | null;
  budget_year?: string | null;
};

export type RepairAssetHistoryViewRequest = {
  request_type?: string | null;
  request_date_from?: Date | null;
  request_date_to?: Date | null;
  repair_status?: string | null;
  ticket_no?: string | null;
  code?: string | null;
  // item_no?: string | null;
  serial_no?: string | null;
  department_name?: string | null;
  work_order_no?: string | null;
};

export type AssetReportPMRepairUploadReq = {
  report_name?: string | null;
  report_period?: string | null;
};
/** End Asset Service Prepair */
