export type PerformanceSummaryListReq = {
  year?: string | Date | null;
  month?: string | Date | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  department_id?: number | null;
  // report_name?: string | null;
};

export type PerformanceSummaryListRes = {
  source?: PerformanceSummaryTotalRes;
  total?: PerformanceSummaryTotalRes;
};

export type PerformanceSummaryRes = {
  year_month?: string | null;
  hospital_name?: string | null;
  department_name?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  borught_forward?: number | null;
  borrow_qty?: number | null;
  return_qty?: number | null;
  remain_qty?: number | null;
};

export type PerformanceSummaryTotalRes = {
  borught_forward?: number | null;
  borrow_qty?: number | null;
  return_qty?: number | null;
  remain_qty?: number | null;
};

export type GetBorrowReportSummaryReq = {
  year?: string | Date | null;
  month?: string | Date | null;
  asset_type_id?: number | null;
  category_id?: number | null;
};

export type GetBorrowReportSummaryListRes = {
  year?: string | Date | null;
  month?: string | Date | null;
  hospital_name?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  total_qty?: number | null;
  minimum_available?: number | null;
  max_item_pool?: number | null;
};

export type GetBorrowReportSummarySendIntReq = {
  year?: number | null | undefined;
  month?: number | null | undefined;
  asset_type_id?: number | null;
  category_id?: number | null;
};
