export type RiskLevel = {
  risk_level?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type AssetType = {
  asset_type_name_en?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type AssetCategory = {
  category_name_en?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type Brand = {
  brand_name_en?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type Model = {
  model_name?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type Department = {
  department_name?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type Building = {
  building_name?: string;
  percent?: number;
  total_rows?: number;
  count_row?: number;
};
export type OverviewDataSummary = {
  percent?: number;
  total_rows?: number;
  count_row?: number;
};

export type GetOverviewReq = {
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  department_id?: string | null;
  building_id?: string | null;
  floor?: string;
  date?: Date;
};

export type GetOverviewSearchReq = {
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  department_id?: string | null;
};
