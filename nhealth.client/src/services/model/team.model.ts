// get list

export type TeamListReq = {
  team_name?: string;
  team_code?: string;
};

export type TeamListRes = {
  team_code?: string;
  team_name?: string;
  detail?: string;
  created_by?: string;
  updated_date?: Date;
  created_date?: Date;
};

export type TeamsRequestListRes = {
  team_name?: string;
  detail?: string;
  status?: string;
  created_by?: string;
  updated_date?: Date;
  created_date?: Date;
};

export type TeamsRequestInsert = {
  team_name?: string;
  detail?: string;
};