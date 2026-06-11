// get list

export type GetProductListReq = {
  product_name?: string;
  product_code?: string;
  brand_id?: string;
  model_id?: string;
  product_type?: string;
  product_category?: string;
  sales_type?: string;
  asset_type_id?: string;
  category_id?: string;
  status?: string;
};

export type GetProductListRes = {
  uuid?: string;
  warehouse_name?: string;
  state?: string;
  updated_date?: string;
  updated_by?: string;
  product_code?: string;
  product_name?: string;
  product_detail?: string;
  product_detail_recommend?: string;
  model_name?: string;
  brand_name_en?: string;
  product_asset_type?: string;
  status?: string;
};

// create

export type Product = {
  product_code?: string;
  product_name?: string;
  product_detail?: string;
  product_detail_recommend?: string;
  product_type?: number;
  product_category?: number;
  brand_id?: number;
  model_id?: number;
  product_asset_type?: string;
  sales_type?: string;
  uuid?: string;
  sku_details?: ProductSku[];
  product_images?: ProductImage[];
  network_group_uuid?: string;
  file_name?: string;
};

export type ProductSku = {
  price?: number;
  price_day?: number;
  unit?: string;
  stock_qty?: number;
  sku_no?: string;
  barcode?: string;
  pack_height?: number;
  pack_width?: number;
  pack_length?: number;
  weight?: number;
  option1?: string;
  option_value1?: string;
  option2?: string;
  option_value2?: string;
  file_uuid?: string;
  asset_items?: string[];
  uuid?: string;
  status?: string;
};

export type ProductImage = {
  file_uuid?: string;
  file_name?: string;
};

// product submit data

export type ProductSubmitDataReq = {
  uuid?: string;
  product_asset_type?: string;
  sales_type?: string;
};
