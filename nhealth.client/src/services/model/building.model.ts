// get list

export type GetBuildingListReq = {
  building_name?: string;
}

export type Building = {
  uuid?: string;
  building_name?: string;
  updated_by?: string;
  updated_date?: Date;
}
