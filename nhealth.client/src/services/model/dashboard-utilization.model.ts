import { computed } from "vue";
export type GetUtilizationReq = {
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  department_id?: string | null;
  building_id?: string | null;
  floor?: string;
  date?: Date;
};

export type GetUtilizationSearchReq = {
  asset_type?: string | null;
  brand?: string | null;
  model?: string | null;
  department_name?: string | null;
  asset_category?: string | null;
  from_date?: string | null;
  to_date?: string | null;
  reserve_status?: string | null;
  usage_year?: number;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  department_id?: string | null;
};

export type GetUtilizationPeriodSearchReq = {
  asset_name?: string | null;
  asset_type?: string | null;
  brand?: string | null;
  model?: string | null;
  dept_name?: string | null;
  department_name?: string | null;
  catagory_name?: string | null;
  asset_category?: string | null;
  group_name?: string | null;
  reserve_sub_dept_name?: string | null;
  year?: string | null;
};
// export type GetUtilizationReserveSearchReq = {
//   asset_name?: string;
//   brand?: string;
//   model?: string;
//   dept_name?: string;
//   catagory_name?: string;
//   from_date?: Date;
//   to_date?: Date;
//   reserve_status?: strinf;
// };

export type BrandUsage = {
  asset_type_id?: number;
  asset_name?: string;
  total?: number;
};

export type BrandReserveStatus = {
  in_use?: number;
  available?: number;
  requiring_return?: number;
};

export type BrandReserveStatusDetail = {
  asset_name?: string;
  brand?: string;
  serial_no?: string;
  borrow_time_en?: string;
  ret_date?: string;
  department_name?: string;
  building?: string;
  floor?: string;
  room?: string;
};
