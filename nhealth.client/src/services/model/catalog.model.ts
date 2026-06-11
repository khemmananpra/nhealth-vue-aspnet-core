export type CatalogResponse = {
  uuid?: string;
  product_name?: string;
  price?: string;
  product_image?: string;
  sales_type?: string;
  created_date?: string | Date | null;
  brand?: CatalogBrandResponse;
  model?: CatalogModelResponse;
  network_group?: CatalogNetworkGroupResponse;
  merchant?: CatalogMerchant;
};
export type CatalogBrandResponse = {
  uuid?: string;
  brand_name_en?: string;
  brand_name_th?: string;
};
export type CatalogModelResponse = {
  uuid?: string;
  model_name?: string;
};
export type CatalogNetworkGroupResponse = {
  uuid?: string;
  group_name?: string;
};
export type CatalogMerchant = {
  uuid?: string;
  merchant_name?: string;
};
