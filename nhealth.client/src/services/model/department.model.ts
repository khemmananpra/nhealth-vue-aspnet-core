// get list

export type GetDepartmentListReq = {
  department_name?: string;
}

export type Department = {
  uuid?: string;
  department_name?: string;
  updated_by?: string;
  updated_date?: Date;
}