export type returnRenterData = {
  uuid?: string;
  order_id?: string;
  total_items?: number;
  delivered_date?: Date;
  updated_date?: Date;
  status?: string;
};
export type GetReturnRenterDataReq = {
  order_id?: string;
  order_qty?: number;
  order_trans_uuid?: string;
  product_name?: string;
  receive_date?: Date;
  return_date?: Date;
  return_qty?: number;
  sku_no?: string;
  status?: string;
  unit_price?: string;
};

export type ReturnDetailRenterData = {
  created_date?: Date;
  delivered_date?: Date;
  merchants?: ReturnDetailForRenter[];
  order_id?: string;
  order_uuid?: string;
  updated_date?: Date;
  status?: string;
};

export type ReturnDetailForRenter = {
  uuid?: string;
  merchant_name?: string;
  items?: ReturnDetailItem[];
};

export type ReturnDetailItem = {
  brand?: {
    uuid?: string;
    brand_name_en?: string;
    brand_name_th?: string;
  };
  end_date?: Date;
  model?: {
    uuid?: string;
    model_name?: string;
  };
  order_qty?: string;
  price?: string;
  product_name?: string;
  product_options?: string;
  product_uuid?: string;
  rental_period?: string;
  rental_plan?: string;
  sales_type?: string;
  sku_image?: string;
  sku_image_src?: string;
  sku_uuid?: string;
  start_date?: Date;
  status?: string;
  unit_price?: string;
  uuid?: string;
};

export type returnLessorData = {
  uuid?: string;
  order_id?: string;
  total_items?: number;
  delivered_date?: Date;
  updated_date?: Date;
  status?: string;
};

export type GetReturnLessorDataReq = {
  order_id?: string;
  order_qty?: number;
  order_trans_uuid?: string;
  product_name?: string;
  receive_date?: Date;
  return_date?: Date;
  return_qty?: number;
  sku_no?: string;
  status?: string;
  unit_price?: string;
};
export type ReturnDetailLessorData = {
  created_date?: Date;
  delivered_date?: Date;
  customers?: ReturnDetailForLessor[];
  order_id?: string;
  order_uuid?: string;
  updated_date?: Date;
  status?: string;
};

export type ReturnDetailForLessor = {
  uuid?: string;
  customer_name?: string;
  items?: ReturnDetailItem[];
};
export type ReturnOrderSummary = {
  total?: number;
  received?: number;
  to_return?: number;
  completed?: number;
  updated_date?: Date;
};

export type ReturnOrderTransactionItemResponse = {
  order_trans_uuid?: string;
  status?: string;
  detail_status?: string;
  order_id?: string;
  return_date?: Date;
  receive_date?: Date;
  updated_date?: Date;
  end_date?: Date;
  sku_no?: string;
  hospital_uuid?: string;
  hospital_name?: string;
  order_detail?: ReturnOrderDetailResponse;
  return_details?: ReturnDetailsResponse[];
};
export type ReturnOrderDetailResponse = {
  order_detail_uuid?: string;
  product_name?: string;
  option1?: string;
  option_value1?: string;
  option2?: string;
  option_value2?: string;
  image_uuid?: string;
  unit_price?: string;
  order_qty?: number;
  return_qty?: number;
  rental_plan?: string;
  rental_option?: string;
  start_date?: Date;
  end_date?: Date;
  detail_status?: string;
  asset_type_code?: string;
  asset_type_name_en?: string;
  asset_type_name_th?: string;
  category_name_en?: string;
  category_name_th?: string;
  ecri_code?: string;
  brand_name_en?: string;
  brand_name_th?: string;
  model_name?: string;
  rental_period?: string;
  qty?: number;
  total_price?: number;
};
export type ReturnDetailsResponse = {
  return_detail_uuid?: string;
  product_name?: string;
  option1?: string;
  option_value1?: string;
  option2?: string;
  option_value2?: string;
  image_uuid?: string;
  unit_price?: string;
  return_qty?: number;
  rental_plan?: string;
  start_date?: Date;
  end_date?: Date;
  return_status?: string;
  asset_type_code?: string;
  asset_type_name_en?: string;
  asset_type_name_th?: string;
  category_name_en?: string;
  category_name_th?: string;
  ecri_code?: string;
  brand_name_en?: string;
  brand_name_th?: string;
  model_name?: string;
  rental_period?: string;
  total_price?: string;
};
