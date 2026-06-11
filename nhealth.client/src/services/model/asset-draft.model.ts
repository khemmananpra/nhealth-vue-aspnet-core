// get list

// export type GetAssetItemDraftReq = {
//   uuid?: string | null;
//   item_no?: string | null;
//   code?: string | null;
//   asset_status?: string | null;
//   department_id?: string | null;
//   sku_no?: string | null;
//   asset_type_id?: string | null;
//   category_id?: string | null;
//   model_id?: string | null;
//   brand_id?: string | null;
// };

// export type GetAssetDraftRes = {
//   item_no?: string | null;
//   code?: string | null;
//   asset_status?: string | null;
//   department_id?: string | null;
//   sku_no?: string | null;
//   asset_type_id?: string | null;
//   category_id?: string | null;
//   model_id?: string | null;
//   brand_id?: string | null;
// };

export type GetAssetDraftListReq = {
  item_no?: string | null;
  code?: string | null;
  // asset_status?: string | null;
  department_id?: string | null;
  // sku_no?: string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
};

// get list by model 
export type GetAssetDraftListRes = {
  uuid?: string | null;
  item_no?: string | null;
  code?: string | null;
  asset_type_name_en?: string | null;
  category_name_en?: string | null;
  brand_name_en?: string | null;
  model_name?: string | null;
  department_name?: string | null; 
};
 
export type AssetItemDraft = {
  uuid?: string | null;
  code?: string | null;
  item_no?: string | null;
  asset_type_id?: number | null;
  category_id?: number | null;
  asset_status?: string | null;
  sku?: string | null;
  brand_id?: number | null;
  model_id?: number | null;
  department_id?: number | null;
};

export type AssetItemDraftSubmitTemp = {
  uuid?: string;
};

