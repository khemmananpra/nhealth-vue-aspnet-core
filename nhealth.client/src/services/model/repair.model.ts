// #region Repair History

export type RepairTimeStatusRes = {
    status?: string | null;
    action_date?: Date | null;
    seq?: number | null;
}

// #endregion

// #region Repair request
export type RepairAssetSearchReq = {
    uuid?: string | null;
    code?: string | null;
    asset_id?: string | null;
    serial_no?: string | null;
    asset_type_id?: number | null;
    category_id?: number | null;
    brand_id?: number | null;
    model_id?: number | null;
    asset_status?: string | null;
    department_id?: number | null;
}

export type RepairAssetSearchRes = {
    uuid?: string | null;
    code?: string | null;
    asset_id?: string | null;
    serial_no?: string | null;
    asset_type_name_en?: string | null;
    category_name_en?: string | null;
    brand_name_en?: string | null;
    model_name?: string | null;
    asset_status?: string | null;
    department_name?: string | null;
}

export type RequstRepairAssetReq = {
    asset_uuid?: string | null;
    department_name?: string | null;
    department_id?: number | null;
    urgent_status?: string | null;
    request_email?: string | null;
    tel_no?: string | null;
    // request_name?: string | null;
    // request_position?: string | null;
    building_name?: string | null;
    floor?: string | null;
    room?: string | null;
    contact_name?: string | null;
    contact_position?: string | null;
    contact_tel_no?: string | null;
    symptom?: string | null;
}

export type RequstRepairAssetRes = {
    uuid?: string | null;
    code?: string | null;
    asset_id?: string | null;
    asset_name?: string | null;
    serial_no?: string | null;
    asset_type_name_en?: string | null;
    category_name_en?: string | null;
    brand_name_en?: string | null;
    model_name?: string | null;
    risk_level?: string | null; 
    department_name?: string | null;
    hospital_name?: string | null;
    warranty_end_date?: Date | null;
    warranty?: string | null;
    history?: RequstRepairAssetHistory[] | [];

    work_order_no?: string | null;
    ticket_no?: string | null;
}

export type RequstRepairAssetHistory = {
    request_date?: Date | null;
    repqir_status?: string | null;
    symptom?: string | null;
    work_order_no?: string | null;
}

export type RequstRepairComponentReq = {
    department_name?: string | null;
    department_id?: number | null;

    urgent_status?: string | null;
    request_email?: string | null;
    tel_no?: string | null;
    building_name?: string | null;
    floor?: string | null;
    room?: string | null;
    contact_name?: string | null;
    contact_position?: string | null;
    contact_tel_no?: string | null;
    symptom?: string | null;
    component_name?: string | null;
    component_detail?: string | null;
}

export type RequstRepairComponentRes = { 
    component_name?: string | null;
    component_detail?: string | null;
    work_order_no?: string | null;
    ticket_no?: string | null;
}

// #endregion

// #region Repair Work Order

export type AssetRepairWorkOrderFilesRes = { 
    file_uuid?: string | null;
    file_name?: string | null;
    file_desc_name?: string | null;
}

export type RepairWorkOrderSearchReq = {
    code?: string | null;
    asset_id?: string | null;
    // serial_no?: string | null;
    work_order_no?: string | null;

    asset_type_id?: number | null;
    category_id?: number | null;
    // brand_id?: number | null;
    // model_id?: number | null;
    risk_level?: string | null;

    repair_status?: string | null;
    sub_status?: string | null;
    urgent_status?: string | null;

    team?: string | null;
    repair_by?: string | null;
    vendor?: string | null;

    repair_location?: string | null;
    budget_year?: Date | null;
    case_analyzing?: string | null;

    request_date_start?: Date | null;
    request_date_end?: Date | null;
    request_type?: string | null;

    request_department_name?: string | null;
    owner_department_id?: number | null;
}

export type RepairWorkOrderSearchRes = {
    uuid?: string | null;
    code?: string | null;
    // asset_id?: string | null;
    request_date?: Date | null;
    urgent_status?: string | null;
    work_order_no?: string | null;
    request_type?: string | null;
    repair_status?: string | null;
    sub_status?: string | null;

    // asset_type_name_en?: string | null;
    category_name_en?: string | null;
    brand_name_en?: string | null;
    model_name?: string | null;
    serial_no?: string | null;
    symptom?: string | null;
    
    first_name?: string | null;
    last_name?: string | null;
    department_name?: string | null;
    building_name?: string | null;
    floor?: string | null;
}

export type RepairWorkOrderInfo = {
    uuid?: string | null;
    code?: string | null;
    asset_id?: string | null;
    asset_name?: string | null;
    serial_no?: string | null;
    asset_type_name_en?: string | null;
    category_name_en?: string | null;
    brand_name_en?: string | null;
    model_name?: string | null;
    risk_level?: string | null;
    warranty_end_date?: Date | null;
    supplier?: string | null;
    component_name?: string | null;
    component_detail?: string | null;

    //#region repair work order
    request_date?: Date | null;
    request_type?: string | null;
    work_order_no?: string | null;
    urgent_status?: string | null;
    request_department?: string | null;
    request_name?: string | null;
    contact_name?: string | null;
    contact_tel_no?: string | null;
    repair_status?: string | null;
    sub_status?: string | null;
    symptom?: string | null;
    //#endregion
    hospital_name?: string | null;
}

export type RepairWorkOrderRes = { 
    //#region Files
    files?: AssetRepairWorkOrderFilesRes[] | null;
    //#endregion
} & RepairWorkOrderInfo

export type RepairWorkOrderRecordReq = {
    
    repair_cost?: string | null;
    repair_date?: Date | null;
    uuid?: string | null;
    labor_cost?: string | null;
    labor_cost_decimal?: number | null;
    spare_parts_cost?: string | number | null;
    spare_parts_cost_decimal?: number | null;
    outside_wages?: string | null;
    outside_wages_decimal?: number | null;
    budget_year?: Date | string | null;

    closed_date?: Date | null;
    result_repair?: string | null;
    result_repair_other?: string | null;
    receive_attachment_url?: string | null;
    delivery_date?: Date | null;
    return_date?: Date | null;
    team?: string | null;
    third_party_contract_cost?: string | null;
    component_name?: string | null;
    component_detail?: string | null;
    
    case_analyzing?: string | null;
    case_analyzing_other?: string | null;
    team_id?: string | null;
    repair_status?: string | null;
    sub_status?: string | null;
    
    fail_in_use?: string | boolean | null;
    cannot_repair?: string | boolean | null;
    cancel_work_order?: string | boolean | null;
    cancel_reason?: string | null;
    repair_remark?: string | null;

    //#quotation
    waiting_quotation?: Date | null;
    request_approve_date?: Date | null;
    receive_spare_part_date?: Date | null;
    receive_part_date?: Date | null;
    //#endregion
    
    //#region location
    repair_location?: string | null;
    repair_by?: string | null;
    receive_date?: Date | null;
    location_date_time?: Date | null;
    //#endregion
    
    //#region vendor
    vendor_id?: string | null;
    repair_vendor_name?: string | null;
    vendor_addr?: string | null;
    vendor_tel?: string | null;
    //#endregion

    engineers?: RepairEngineer[] | null;
    spare_parts?: RepairSparePart[] | null;
    accessories?: RepairAccessory[] | null;

    //#region Files
    customer_sign_manual_file?: AssetRepairWorkOrderFilesRes[] | null;
    quotation_files?: AssetRepairWorkOrderFilesRes[] | null;
    delivery_files?: AssetRepairWorkOrderFilesRes[] | null; 
    //#endregion

    //#region Sign
    delivery_contact_name?: string | null;
    delivery_contact_tel?: string | null;
    delivery_contact_email?: string | null;
    delivery_by?: string | null;
    delivery_by_detail?: string | null;
    delivery_online_sign?: string | null;
    delivery_deliver_signature?: string | null;
    delivery_deliver_signature_name?: string | null;
    delivery_deliver_signature_date?: Date | null;
    delivery_customer_signature?: string | null;
    delivery_customer_signature_name?: string | null;
    delivery_customer_signature_date?: Date | null;
    return_receive_email?: string | null;
    return_remark?: string | null;
    return_signature?: string | null;
    return_signature_name?: string | null;
    return_signature_date?: Date | null;
    return_receive_signature?: string | null;
    return_receive_signature_name?: string | null;
    return_receive_signature_date?: Date | null;

    customer_online_sign?: string | null;
    customer_signature?: string | null;
    customer_signature_name?: string | null;
    
    //#endregion

    //#region inspection

    repair_inspection_status?: string | null;
    
    //#endregion
}

// export type RepairExternalDelivery  = {
//     delivery_contact_name?: string | null;
//     delivery_contact_tel?: string | null;
//     delivery_contact_email?: string | null;
//     delivery_by?: string | null;
//     delivery_by_detail?: string | null;
//     delivery_online_sign?: string | null;
//     delivery_deliver_signature?: string | null;
//     delivery_deliver_signature_name?: string | null;
//     delivery_deliver_signature_date?: Date | null;
//     delivery_customer_signature?: string | null;
//     delivery_customer_signature_name?: string | null;
//     delivery_customer_signature_date?: Date | null;
//     return_receive_email?: string | null;
//     return_remark?: string | null;
//     return_signature?: string | null;
//     return_signature_name?: string | null;
//     return_signature_date?: Date | null;
//     return_receive_signature?: string | null;
//     return_receive_signature_name?: string | null;
//     return_receive_signature_date?: Date | null;
// }

export type RepairEngineer = {
    engineer_uuid?: string | null;
    engineer_name?: string | null;
}

export type RepairSparePart = {
    repair_history_uuid?: string | null;
    part_name?: string | null;
    serial_no?: string | null;
    price?: number | null;
    qty?: number | null;
    unit?: string | null;
    total?: number | null;
    uuid?: string | null;
}

export type RepairAccessory = { 
    repair_history_uuid?: string | null;
    accessory_name?: string | null;
    brand_name?: string | null;
    model_name?: string | null;
    serial_no?: string | null;
    qty?: number | null;
    uuid?: string | null;
}

export type RepairWorkOrderCountStatus = { 
    status_new?: number | null;
    status_open?: number | null;
    status_repairing?: number | null;
    status_all?: number | null;
    last_update?: Date | null;
}

export const EmptyExternalValue = {
    //#region delivery
    delivery_date: null,
    //#endregion

    accessories: [],
        
    //#region Files
    delivery_files: [],
    //#endregion
        
    //#region Sign
    delivery_contact_name: null,
    delivery_contact_tel: null,
    delivery_contact_email: null,
    delivery_by: null,
    delivery_by_detail: null,
    delivery_online_sign: null,
    delivery_deliver_signature: null,
    delivery_deliver_signature_name: null,
    delivery_deliver_signature_date: null,
    delivery_customer_signature: null,
    delivery_customer_signature_name: null,
    delivery_customer_signature_date: null,
    return_receive_email: null,
    return_remark: null,
    return_signature: null,
    return_signature_name: null,
    return_signature_date: null,
    return_receive_signature: null,
    return_receive_signature_name: null,
    return_receive_signature_date: null,
    // #endregion
}
// #endregion

// #region inspacetion

export type RepairInspacetionConstReq = {
    repair_inspection_class?: string | null;
    repair_inspection_type?: string | null;
    const_of_list?: string[] | null;
}

export type RepairInspacetionConstRes = {
    const_of?: string | null;
    const_operator?: string | null;
    const_value?: string | null;
    const_unit?: string | null;
}

export type RepairWorkOrderInspectionReq = {
    repair_history_uuid?: string | null;
    repair_inspection_uuid?: string | null;
    repair_inspection_class?: string | null;
    repair_inspection_type?: string | null;
    approver?: string | null;
    inspection_date?: Date | null;
}

export type RepairInspection = {
    
    uuid?: string | null;
    repair_history_uuid?: string | null;
    inspection_date?: string | null;
    repair_inspection_class?: string | null;
    repair_inspection_type?: string | null;
    approver?: string | null;
    approve_name?: string | null;
    approve_uuid?: string | null;
    status?: string | null;
    detail?: RepairInspectionDetail[] | [];

}

export type RepairInspectionDetail = {
    
    id?: number | null;
    detail_name?: string | null;
    result?: string | null;
    const_of?: string | null;
    const_operator?: string | null;
    const_value?: string | null;
    const_unit?: string | null;
    inspection_result?: string | null;
    inspection_result_unit?: string | null;
    remark?: string | null;
    uuid?: string | null;
    subject_id?: number | null;
    subject_name?: string | null;
    
}

export type RepairInspectionSubject = { 
  subject_name?: string | null;
  subject_id?: number | null;
  is_show_class_type?: boolean | null;
  detail?: RepairInspectionDetail[] | [];
}

export type RepairWorkOrderInspRes = {
    uuid?: string | null;
    status?: string | null; 
}
 
export type RepairInspectionInfoRes = {
    repair_data?: RepairWorkOrderInfo | null;
    inspection_data?: RepairInspection | null;
    reason?: string | null;
}
 

export type RepairWorkOrderInspectionSearchReq = {
    code?: string | null;
    asset_id?: string | null;
    serial_no?: string | null;
    work_order_no?: string | null; 

    asset_type_id?: number | null;
    category_id?: number | null; 

    inspection_status?: string | null; 

    team?: string | null;

    inspection_date_start?: Date | null;
    inspection_date_end?: Date | null;

    request_department_name?: string | null;
}

export type RepairWorkOrderInspectionSearchRes = {
    code?: string | null;
    serial_no?: string | null;
    asset_type_name_en?: string | null;
    category_name_en?: string | null;
    brand_name_en?: string | null;
    model_name?: string | null;
    symptom?: string | null;
    department_name?: string | null;
    work_order_no?: string | null;
    inspection_date?: Date | null;
    status?: string | null;
    uuid?: string | null;
    request_type?: string | null;
    requester?: string | null;
    is_approver?: boolean | null;
}

export type RepairInspectionJudgmentReq = {
    reason?: string | null;
    uuid?: string | null;
    result?: string | null;
}
// #endregion
// #endregion

// #region data 
 
export const SIGNOPTIONDATA = [
    {
        name:'online_sign',
        value: 'y'
    },
    {
        name:'manual_sign',
        value: 'n'
    }
] as any;

export const REPAIR_LOCATION = {
    Internal: "internal",
    External: "external",
};

export const DELIVERYBY = {
    Vendor: "vendor",
    LogisticAgent: "logistic_agent"
};

export const REPAIRBY = {
    RepairService: "repair_service",
    SelfRepair: "self_repair",
    Vendor: "vendor", 
}; 

export const REPAIR_INSP_STATUS = {
    InProcess: "in_process",
    WaitingApprove: "waiting_approve",
    Approved: "approved",
    Reject: "reject", 
};
// #endregion