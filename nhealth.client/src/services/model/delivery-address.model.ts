export type DeliveryAddresses = {
  uuid?: string;
  address_name?: string;
  contract_name?: string;
  street_address?: string;
  sub_district?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  tel_no?: string;
  email?: string;  
  default_delivery_address?: string;
} 

export type DeliveryAddressesRes = {
  uuid?: string;
  address_name?: string;
  contract_name?: string;
  street_address?: string;
  sub_district?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  tel_no?: string;
  email?: string;  
  default_delivery_address?: string;
  full_address?:string;
}