// get order lessor
export type GetOrderLessorReq = {
  order_id?: string;
  customer_name?: string;
  status?: string;
};

export type GetOrderLessorRes = {
  uuid?: string;
  order_id?: string;
  total_items?: string;
  delivered_date?: string;
  updated_date?: string;
  status?: string;
  vendor_name?: string;
};

export type OrderHistory = {
  order_uuid?: string;
  order_id?: string;
  created_date?: Date;
  updated_date?: Date;
  delivered_date?: Date;
  status?: string;
  cancel_order_reason?: string;
  sales_type?: string;
  customers?: OrderHistoryCustomer[];
};

export type OrderHistoryCustomer = {
  uuid?: string;
  customer_name?: string;
  items?: OrderHistoryCustomerItem[];
};

export type OrderRenterHistory = {
  order_uuid?: string;
  order_id?: string;
  created_date?: Date;
  updated_date?: Date;
  delivered_date?: Date;
  status?: string;
  cancel_order_reason?: string;
  sales_type?: string;
  merchants?: OrderHistoryCustomer[];
};

export type OrderHistoryMerchant = {
  uuid?: string;
  merchant_name?: string;
  items?: OrderHistoryCustomerItem[];
};

export type OrderHistoryCustomerItem = {
  uuid?: string;
  sku_uuid?: string;
  product_uuid?: string;
  product_name?: string;
  product_options?: string;
  brand?: {
    uuid?: string;
    brand_name_en?: string;
    brand_name_th?: string;
  };
  model?: {
    uuid?: string;
    model_name?: string;
  };
  unit_price?: string;
  order_qty?: string;
  price?: string;
  sales_type?: string;
  rental_plan?: string;
  start_date?: Date;
  end_date?: Date;
  sku_image?: string;
  status?: string;
  rental_period?: string;
};
export type OrderCancelReq = {
  order_trans_uuid?: string;
  cancel_order_reason?: string;
};
