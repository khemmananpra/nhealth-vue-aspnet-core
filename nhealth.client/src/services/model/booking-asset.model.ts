export type GetBookingAssetListReq = {
  from_date?: Date | string | null;
  to_date?: Date | string | null;
  asset_type_id?: string | null;
  category_id?: string | null;
  model_id?: string | null;
  brand_id?: string | null;
  category_uuid?: string | null;

  // report_name?: string | null;
};

export type GetBookingAssetListRes = {
  model_uuid?: string | null;
  model_name?: string | null;
  brand_uuid?: string | null;
  brand_name?: string | null;
  asset_type_uuid?: string | null;
  asset_type_code?: string | null;
  asset_type_name?: string | null;
  stock?: number | null;
  not_available?: number | null;
  category_uuid?: string | null;
  uuid?: string | null;
};

export type GetBookingAssetNotAvailableRes = {
  from_date?: Date | string | null;
  to_date?: Date | string | null;
};

export type GetBookingAssetWithModelReq = {
  from_date?: Date | string | null;
  to_date?: Date | string | null;
  model_uuid?: string | null;
  category_uuid?: string | null;
};

export type GetBookingAssetWithModelRes = {
  model_uuid?: string | null;
  model_name?: string;
  brand_uuid?: string | null;
  brand_name?: string;
  asset_type_uuid?: string | null;
  asset_type_code?: string;
  asset_type_name?: string;
  category_uuid?: string | null;
  category_name?: string;
  stock?: number | null;
  not_available?: number | null;
  available?: number | null;
  model_file_uuid?: string | null;
};

export type BookingAsset = {
  model_uuid?: string | null;
  category_uuid?: string | null;
  from_date?: Date | string | null;
  to_date?: Date | string | null;
  department_id?: number | null;
  sub_department_id?: number | null;
  booking_qty?: number | 1;
  receiver?: string | null;
  tel_no?: string | null;
  booking_remark?: string;
  asset_type_id?: number;
  category_id?: number;
  brand_id?: number;
  model_id?: number;
  building_id?: number | null;
  floor?: string | null;
  room?: string | null;
};

export type BookingAssetResponse = {
  trans_uuid?: string | null;
  request_no?: string | null;
  model_uuid?: string | null;
  model_name?: string | null;
  brand_uuid?: string | null;
  brand_name?: string | null;
  asset_type_uuid?: string | null;
  asset_type_code?: string | null;
  asset_type_name?: string | null;
  category_uuid?: string | null;
  category_name?: string | null;
  department_uuid?: string | null;
  department_name?: string | null;
  sub_department_uuid?: string | null;
  sub_department_name?: string | null;
  booking_qty?: number | null;
  contract_receiver_name?: string | null;
  contract_tel_no?: string | null;
  booking_remark?: string | null;
  booking_date_from?: string | null;
  booking_date_to?: string | null;
};

export type CalendarEvents = {
  start: string | Date; // Required.
  end: string | Date; // Required.
  // Instead of formatted dates, you can also provide Javascript Date objects:
  // start: new Date(2018, 11 - 1, 19, 12, 0),
  // end: new Date(2018, 11 - 1, 19, 14, 0),
  title?: string | null; // Optional.
  content?: string | null; // Optional.
  class?: string | null; // Optional - space-separated css classes.
  background?: boolean | null; // Optional. (Event type not CSS property)
  split?: number | string | null; // Optional.
  allDay?: boolean | null; // Optional.
  deletable?: boolean | false | null; // optional - force undeletable when events are editable.
  resizable?: boolean | false | null; // optional - force unresizable when events are editable.
  disabled?: boolean | false | null;
};
