
export interface RegisterModel { 
  hospital_name?: string;
  hospital_name_th?: string;
  company_name?: string;
  street_address?: string;
  city?: string | null;
  state?: string | null;
  sub_district?: string | null;
  zip_code?: string | null;
  tel_no?: string | null;
  status?: string | null;
  attachment: AttachmentModel[];
}

export interface AttachmentModel{
  file_uuid:string;
}
