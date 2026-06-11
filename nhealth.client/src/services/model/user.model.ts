// get list

export type GetUserListReq = {
  username?: string;
  role_id?: string;
  status?: string;
}

export type GetUserListRes = { 
  username?: string;
  role_name?: string;
  status?: string;
  updated_by?: Date;
  updated_date?: Date;
  created_date?: Date;  
  
  roles?: string;
}

export type Users = {
  uuid?: string | null;
  username?: string | null;
  password?: string;
  first_name?: string;
  last_name?: string;
  first_name_th?: string;
  last_name_th?: string;
  user_position?: string;
  tel_no?: string;
  role_id?: number;
  role_name?: string;
  status?: string; 
  department_id?: number; 
  department_name?: string; 
  sub_department_id?: number; 
  
  roles?: number[] | string;
  roles_array?: string[] | number[] | string;
  signature?: string | null;
  hospital_name?: string | null;
  hospital_name_th?: string | null;
}

export type SignatrueReq = {
  uuid?: string;
  signature?: string | null;
}