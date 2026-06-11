// get list

export type GetVendorListReq = {
  vendor_name?: string;
  vendor_code?: string;
};

export type Vendor = {
  uuid?: string;
  vendor_name?: string;
  vendor_code?: string;
  street_address?: string;
  sub_district?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  tel_no?: string;
  email?: string;
  remark?: string;
  is_active?: string;
  updated_by?: string;
  updated_date?: Date;
  address?: string;
};

export type VendorRequest = {
  vendor_name?: string;
  status?: string;
  created_by?: string;
  updated_date?: Date;
  created_date?: Date;
};

export type GetVendorRequestListReq = {};
export type VendorRequestInsert = {
  vendor_name?: string;
  street_address?: string;
  sub_district?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  tel_no?: string;
  email?: string;
  remark?: string;
};
