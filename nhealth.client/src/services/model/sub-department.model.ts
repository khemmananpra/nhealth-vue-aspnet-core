// get list

export type GetSubDepartmentListReq = {
  sub_department_name?: string | null;
  department_uuid?: string | null;
}

export type SubDepartments = {
  uuid?: string;
  sub_department_name?: string;
  updated_by?: string;
  updated_date?: Date;
}

export type SubDepartmentsRequest = {
  uuid?: string;
  sub_department_name?: string;
  department_uuid?: string | null;
}