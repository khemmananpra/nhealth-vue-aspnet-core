export type Tooling = {
  id?: string | null;
  id_code?: string | null;
  serial_no?: string | null;
  asset_type_id?: number | null;
  category_id?: number | null;
  brand_id?: number | null;
  model_id?: number | null;
  cal_date?: Date | string | null;
  next_cal_date?: Date | string | null;
  calibrated_by?: string | null;
  certificate_no?: string | null;
  file_uuid?: string | null;
  uuid?: string | null;
  cert_traceable_by?: string | null;
}

export type ToolingCriterial = {
    id_code?: string | null;
    serial_no?: string | null;
    asset_type_id?: number | null;
    category_id?: number | null;
}

export type ToolingListResponse = {
    id_code?: string | null;
    serial_no?: string | null;
    category_name?: string | null;
    cal_date?: Date | null;
    next_cal_date?: Date | null;
    calibrated_by?: string | null;
    certificate_no?: string | null;
    file_uuid?: string | null;
    uuid?: string | null;
}
export type CalibrationListRequest = {
    tooling_uuid?: string | null;
}

export type CalibrationListResponse = {
    tooling_uuid?: string | null;
    cal_date?: Date | string | null;
    next_cal_date?: Date | string | null;
    calibrated_by?: string | null;
    certificate_no?: string | null;
    file_uuid?: string | null;
    uuid?: string | null;
}