// get list

export type GetJobListReq = {
  file_name?: string;
  job_type?: string;
  status?: string;
  result?: string;
}

export type GetJobListRes = {
  id?: number;
  file_name?: string;
  job_type?: string;
  status?: string;
  total_record?: number;
  success?: number;
  error?: number
  uuid?: string;
  created_date?: Date;
  created_by?: string;
}