// get list

export type GetBusinessListReq = {
  hospital_name?: string;
  hospital_name_th?: string;
  company_name?: string;
  street_address?: string,
  sub_district?: string,
  city?: string,
  state?: string,
  zip_code?: string,
  tel_no?: string,
}


// get hospital on boarding per bu

export type HospitalBoarding = {
  uuid?: string;
  bu_name?: string;
  street_address?: string;
  sub_district?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  tel_no?: string;
  email?: string;
  hospital_name?: string;
  hospital_name_th?: string;
  company_name?: string;
  updated_date?: string;
  updated_by?: string;
}