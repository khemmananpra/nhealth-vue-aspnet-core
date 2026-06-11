export type PmCalPlanTempateCriteria = {
  year?: string | Date | number | null;
  department_id?: number | null;
};

export type PmCalPlanSearchCriteria = {
  code?: string;
  pm_plan_type?: string;
  cal_plan_type?: string;
  category_id?: number;
  asset_id?: string;
  brand_id?: number;
  model_id?: number;
  serial_no?: string;
  risk_level?: string;
  year?: string | Date | null;
  month?: string | Date | null;
  plan_action?: string;
  asset_type_id?: number;
  asset_uuid?: string;
  department_id?: number | null;
  sub_department_id?: number | null;
  vendor_pm?: string | null;
  vendor_cal?: string | null;
  pm_grouping?: string | null;
  cal_grouping?: string | null;

};

export type PmCalPlanRes = {
  code?: string;
  plan_type?: string;
  plan_action?: string;
  category_name?: string;
  month?: number;
  year?: number;
  frequency?: number;
  asset_id?: string;
  brand_name?: string;
  model_name?: string;
  serial_no?: string;
  plan_date_from?: Date;
  plan_date_to?: Date;
  team?: string;
  vendor_name?: string;
  asset_uuid?: string;
  asset_name?: string;
  room?: string;
  floor?: string;
  risk_level?: string;
  building_name?: string;
  department_name?: string;
  register_date?: Date;
  asset_type_name?: string;
  registeration_date?: string | Date | null;
  supplier?: string;
  warranty_end_date?: string | Date | null;
};

export type PmCalPlanReq = {
  pmPlan?: PmPlanReq;
  calPlan?: CalPlanReq;
};

export type PmPlanReq = {
  plan_type?: string | null;
  grouping?: string | null;
  team_id?: number | null;
  vendor_id?: number | null;
  frequency?: number | null;
  year?: string | Date | null;
  next_plan?: string | Date | null;
  asset_uuid?: string;
};

export type CalPlanReq = {
  plan_type?: string | null;
  grouping?: string | null;
  team_id?: number | null;
  vendor_id?: number | null;
  frequency?: number | null;
  year?: string | Date | null;
  next_plan?: string | Date | null;
  asset_uuid?: string;
};

export type PmCalWorkOrderReq = {
  year?: Date | number | string | null;
  group_work_order_uuid?: string | null;

  code?: string | null;
  asset_id?: string | null;
  asset_name?: string | null;
  serial_no?: string | null;
  
  brand_id?: number | null;
  model_id?: number | null;
  risk_level?: string | null;

  department_id?: number | null;
  sub_department_id?: number | null;
  vendor_id?: number | null;
  grouping?: string | null;
  plan_type?: string | null;  
  plan_action?: string;
}

export type PmCalWorkOrderRes = {
 process_year?: string | null;
 customer_name?: string | null;
 created_date?: Date | null;
 created_by?: Date | null;
 department_name?: string | null;
 department_id?: number | null;
 group_work_order_uuid?: string | null;
 total_asset?: number | null;
}

export type PmCalPlanForWorkOrderReq = {
  code?: string | null;
  serial_no?: string | null;
  brand_id?: number | null;
  model_id?: number | null;
  asset_type_id?: number | null;
  category_id?: number | null;
  department_id?: number | null;
  risk_level?: string | null;
  year?: Date | string | number | null;
  registeration_date?: Date | null;
  warranty_start_date?: Date | null;  
}

export type PmCalPlanReportCriteria = {
  year?: string | Date | number | null;
  department_id?: number | null;
};

export type PmCalPlanForWorkOrderRes = {  
  code_id?: string | null;
  asset_id?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  plan_action?: string | null;
  plan_type?: string | null;
  frequency?: number | null;
  start_plan_date?: Date | null;
  department_name?: string | null;
  warranty_start_date?: Date | null;
  registeration_date?: Date | null;
}


export type PmCalWorkOrderManagementListReq = {
  plan_year?: Date | string | number | null;
  year?: Date | string | number | null;
  month?: Date | string | number | null;
  code?: string | null;
  asset_type_id?: number | null;
  category_id?: number | null;
  risk_level?: string | null;
  department_id?: number | null;
  brand_id?: number | null;
  model_id?: number | null;
  serial_no?: string | null;
  asset_id?: string | null;
  team_id?: number | null;
  vendor_id?: number | null;
  grouping?: string | null;
  work_order_no?: number | null;
  document?: number | boolean | null;
  pm_cal_result?: string | null;
  work_order_status?: string | null;
  plan_type?: string | null;
  plan_action?: string | null;
}


export type PmCalWorkOrderManagementListRes = {
  work_order_no?: number | null;
  code?: string | null;
  asset_id?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  plan_action?: string | null;
  plan_type?: string | null;
  frequency?: number | null;
  start_plan_date?: Date | null;
  vendor_name?: string | null;
  team_name?: string | null;
  count_file?: number | 0;
  pm_cal_result?: string | null;
  status?: string | null; 
  uuid?: string | null;
}

export type PmCalWorkOrderApprovementListReq = {
  plan_year?: Date | string | number | null;
  year?: Date | string | number | null;
  month?: Date | string | number | null;
  code?: string | null;
  category_id?: number | null;
  department_id?: number | null;
  work_order_no?: number | null;
  work_order_status?: string | null;
}

export type PmCalWorkOrderApprovementListRes = {
  work_order_no?: number | null;
  code?: string | null;
  asset_id?: string | null;
  // asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  pm_cal_result?: string | null;
  department_name?: string | null;
  status?: string | null; 
  uuid?: string | null;
}

export type PmCalWorkOrderManagementProcess = {
  work_order_no?: number | null;
  code?: string | null;
  asset_id?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  plan_action?: string | null;
  plan_type?: string | null;
  vendor_name?: string | null;
  team_name?: string | null; 
  pm_cal_result?: string | null;
  status?: string | null;
  engineer_by?: string | null;
  approve_by?: string | null;
  distribute_date?: Date | null;
  issue_date?: Date | null;
  completion_date?: Date | null;
  pm_cal_date?: Date | null;
  reason?: string | null;
  pm_cal_cost?: number | null;
  remark?: string | null;
  risk_level?: string | null;
  department_name?: string | null;
  team_id?: number | null;
  vendor_id?: number | null; 
  uuid?: string | null;
  category_id?: number | null; 
  pm_cal_checklist_uuid?: string | null;
  can_approve?: string | null;
  approve_reason?: string | null;
  show_none_checklist?: string | null;
  has_signature?: string | null;
  files?: PmCalWorkOrderManagementFileRes[] | null;  

  engineer_name?: string | null;
  approve_name?: string | null;
}

export type PmCalWorkOrderManagement = {
  work_order_no?: number | null;
  uuid?: string | null;
  pm_cal_result?: string | null;
  status?: string | null;
  engineer_by?: string | null;
  approve_by?: string | null;
  distribute_date?: Date | null;
  issue_date?: Date | null;
  completion_date?: Date | null;
  pm_cal_date?: Date | null;
  reason?: string | null;
  pm_cal_cost?: number | null;
  remark?: string | null; 
  files?: PmCalWorkOrderManagementFileReq[] | null;
}

export type PmCalWorkOrderManagementFileRes = {
  work_order_no?: number | null;
  file_uuid?: string | null;
  file_name?: string | null;
  is_certificate?: string | null;
  download_count?: number | null;
}

export type PmCalWorkOrderManagementFileReq = {
  work_order_no?: number | null;
  file_uuid?: string | null;
}

export type ToolingForWorkOrderRes = {
  calibrated_date?: Date | null;
  certificate_no?: string | null;
  uuid?: string | null;
  code?: string | null;
  serial_no?: string | null;
  category_name?: string | null;
  toolings_calibration_history_uuid?: string | null;
} 

export type CheckListForWorkOrderRes = {
  work_order_no?: number | null;
  category_id?: number | null;
}

export type PmCalPlanAnnualMaintenanceRes = {  
  asset_id?: string | number | null;
  code?: string | number | null;
  asset_status?: string | number | null;
  serial_no?: string | number | null;
  risk_level?: string | number | null;
  category_name_en?: string | number | null;
  brand_name_en?: string | number | null;
  model_name?: string | number | null;
  hospital_name?: string | number | null;
  department_name?: string | number | null;
  asset_uuid?: string | number | null;
  plan_action?: string | number | null;
  group_plan_uuid?: string | number | null;
  plan_type?: string | number | null;
  grouping?: string | number | null;
  team_id?: string | number | null;
  vendor_id?: string | number | null;
  frequency?: string | number | null;
  start_plan_date?: string | number | null;
  jan_current?: number | null;
  feb_current?: number | null;
  mar_current?: number | null;
  apr_current?: number | null;
  may_current?: number | null;
  jun_current?: number | null;
  jul_current?: number | null;
  agu_current?: number | null;
  sep_current?: number | null;
  oct_current?: number | null;
  nov_current?: number | null;
  dec_current?: number | null;
  jan_next?: number | null;
  feb_next?: number | null;
  mar_next?: number | null;
  apr_next?: number | null;
  may_next?: number | null;
  jun_next?: number | null;
  jul_next?: number | null;
  agu_next?: number | null;
  sep_next?: number | null;
  oct_next?: number | null;
  nov_next?: number | null;
  dec_next?: number | null;
}

export type PmCalWorkOrderToNCerReq = {
  year?: Date | string | null;
  month?: Date | string | null;
  vendors?: number[] | null;
}

export type PmCalWorkOrderToNCerRes = {
  work_order_pm?: number | null;
  work_order_cal?: number | null;
  code?: string | null;
  asset_id?: string | null;
  department_name?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  serial_no?: string | null;
  asset_status?: string | null;
  risk_level?: string | null;
  year?: number | null;
  month?: number | null;
  group_plan_uuid?: string | null;
  pm?: string | null;
  cal?: string | null;
  pmOrNull?: string | null;
  calOrNull?: string | null;
  jan?: string | null;
  feb?: string | null;
  mar?: string | null;
  apr?: string | null;
  may?: string | null;
  jun?: string | null;
  jul?: string | null;
  aug?: string | null;
  sep?: string | null;
  oct?: string | null;
  nov?: string | null;
  dec?: string | null;
}

export type PmCalWorkOrderCheckListReq = {
  work_order_no?: number | null;
  remark?: string | null;
  detail?: PmCalWorkOrderCheckListDetailRes[] | null;
  tooling?: ToolingForWorkOrderRes[] | null;
}

export type PmCalWorkOrderCheckListDetailReq = {
  detail_name?: string | null;
  subject_name?: string | null;
  subject_id?: number | null;
  pm_cal_checklist_detail_id?: number | null;
  result?: string | string[] | null;
  remark?: string | string[] | null;
}

export type  PmCalWorkOrderCheckListToolingReq = {
  toolings_calibration_history_uuid?: string | null;
} 

export type PmCalWorkOrderCheckListRes = {
  work_order_no?: number | null;
  remark?: string | null;
  pm_cal_checklist_uuid?: string | null;
  checklist_by?: string | "nhealth"; 
  detail?: PmCalWorkOrderCheckListDetailRes[] | null;
  tooling?: ToolingForWorkOrderRes[] | null;
}

export type PmCalWorkOrderCheckListDetailRes = {
  detail_name?: string | null;
  subject_name?: string | null;
  subject_id?: number | null;
  pm_cal_checklist_detail_id?: number | null;
  result?: string | string[] | null;
  remark?: string | string[] | null;
}

export type PmCalWorkOrderCheckListSubject = { 
  subject_name?: string | null;
  subject_id?: number | null;
  detail?: PmCalWorkOrderCheckListDetailRes[] | null;
}

export type PmCalWorkOrderApprovementReq = {
  show_none?: boolean | null;
  issue_date?: Date | null;
  approve_reason?: string | null;
  uuid?: string | null;

}
// export type PmCalWorkOrderCheckToolingRes = {
//   calibrated_date?: Date | null;
//   certificate_no?: string | null;
//   uuid?: string | null;
//   code?: string | null;
//   serial_no?: string | null;
//   category_name?: string | null;
//   toolings_calibration_history_uuid?: string | null;
// }