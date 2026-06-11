import { key } from './../stores/index';
export interface AssetItems {
  //id: number;
  code: string;
  item_no: string;
  asset_type_id: number | String;
  category_id: number;
  brand_id: number | null;
  model_id: number | null;
  serial_no: string | null;
  clinical_alarm: string | null;
  asset_status: string | null;
  power_consumption: string | null;
  software_version: string | null;
  risk_level: string | null;
  classification: string | null;
  estimated_use_life: string | null;
  hospital_id: number | null;
  bu_id: number | null;
  department_id: number | null;
  building_id: number | null;
  floor: string | null;
  room: string | null;
  personal_in_charge: string | null;
  phone_no: string | null;
  engineering_department: string | null;
  pm_engineer_team: string | null;
  cal_engineer_team: string | null;
  vendor_pm: string | null;
  vendor_cal: string | null;
  tor: string | null;
  purchase_date: string | null;
  receive_date: string | null;
  registeration_date: string | null;
  warranty_period: number | null;
  warranty_start_date: string | null;
  warranty_end_date: string | null;
  warranty_pm: string | null;
  warranty_cal: string | null;
  price: number;
  supplier: string | null;
  ownership: string | null;
  po_no: string | null;
  contract_no: string | null;
  invoice_no: string | null;
  document_no: string | null;
  manufacturing_country: string | null;
  remark: string | null;
  //created_date: string | null;
  //created_by: string | null;
  //updated_date: string | null;
  //updated_by: string | null;
  //approved_date: string | null;
  //approved_by: string | null;
  uuid: string | null;
}

export interface AssetItemsEntity {
  /*Asset*/
  code: string;
  item_no: string;
  asset_type_id: number | String;
  category_id: number;
  asset_status: string | null;
  sku: string | null;

  /*Brand and Model*/
  brand_id: number | null;
  model_id: number | null;
  serial_no: string | null;

  /*Marranty Info*/
  warranty_period: number | null;
  warranty_start_date: Date | null;
  warranty_end_date: Date | null;
  warranty_pm: string | null;
  warranty_cal: string | null;

  /*Location*/
  hospital_name: string | null;
  bu_id: number | null;
  department_id: number | null;
  building_id: number | null;
  floor: string | null;
  room: string | null;

  /*PM & CAL*/
  personal_in_charge: string | null;
  phone_no: string | null;
  power_consumption: string | null;
  risk_level: string | null;
  classification: string | null;
  estimated_use_life: string | null;
  pm_period: number | null;
  cal_period: number | null;
  pm_engineer_team: string | null;
  cal_engineer_team: string | null;
  vendor_pm: string | null;
  vendor_cal: string | null;
  tor: string | null;

  /*Purchase Info*/
  purchase_date: string | null;
  receive_date: string | null;
  registeration_date: string | null;
  price: number;
  supplier: string | null;
  ownership: string | null;
  po_no: string | null;
  contract_no: string | null;
  invoice_no: string | null;
  document_no: string | null;
  manufacturing_country: string | null;

  /*Approve Info*/
  remark: string | null;
  approved_by: string | null;
}

export interface AssetItemsUpdateEntity extends AssetItemsEntity {
  uuid: string;
}

export interface OptionsList {
  code: string;
  name: string;
  key: string;
}

export interface AssetItemsList {
  asset_type_name_en: string;
  category_name_en: string;
  ecri_code: string;
  brand_name_en: string;
  model_name: string;
  qty: string;
}

export interface AssetItemsListCriteria {
  code: string;
  item_no: string;
  asset_type_id: number | string;
  category_id: number | string;
}

export interface AssetItemsDetail {
  asset_type_name_en: string;
  category_name_en: string;
  ecri_code: string;
  serial_no: string;
  building_name: string;
  asset_status: string;
}

export interface AssetItemsDetailCriteria {
  brand_name_en: string;
  model_name: string;
  asset_type_name_en: string;
  category_name_en: string;
}

export interface AssetItemsFormbody {
  listCriteria: AssetItemsListCriteria;
  listFromData: AssetItemsList;
}

export const AssetItemsListCriteriaDefault: AssetItemsListCriteria = {
  code: null,
  item_no: null,
  asset_type_id: null,
  category_id: null,
};

export const AssetItemsDetailCriteriaDefault: AssetItemsDetailCriteria = {
  model_name: null,
  brand_name_en: null,
  asset_type_name_en: null,
  category_name_en: null,
};

export const AssetItemsListDefault: AssetItemsList = {
  asset_type_name_en: null,
  category_name_en: null,
  ecri_code: null,
  brand_name_en: null,
  model_name: null,
  qty: null,
};

export const AssetItemsFormbodyDefault = {
  listCriteria: AssetItemsListCriteriaDefault,
  listFromData: AssetItemsListDefault,
};

export const AssetItemsGroup = [
  {
    tabName: "asset",
    isOptional: false,
    entityName: ["code", "item_no", "asset_type_id", "category_id", "asset_status"],
  },
  {
    tabName: "brand_and_model",
    isOptional: true,
    entityName: ["brand_id", "model_id", "serial_no"],
  },
  {
    tabName: "warranty_info",
    isOptional: true,
    entityName: ["warranty_period", "warranty_start_date", "warranty_end_date", "warranty_pm", "warranty_cal"],
  },
  { tabName: "location", isOptional: true, entityName: ["hospital_name", "bu_id", "department_id", "building_id", "floor", "room"] },
  {
    tabName: "pm_cal",
    isOptional: true,
    entityName: [
      "personal_in_charge",
      "phone_no",
      "power_consumption",
      "risk_level",
      "classification",
      "estimated_use_life",
      "pm_period",
      "cal_period",
      "pm_engineer_team",
      "cal_engineer_team",
      "vendor_pm",
      "vendor_cal",
      "tor",
    ],
  },
  {
    tabName: "purchase_info",
    isOptional: true,
    entityName: [
      "purchase_date",
      "receive_date",
      "registeration_date",
      "price",
      "supplier",
      "ownership",
      "po_no",
      "contract_no",
      "invoice_no",
      "document_no",
      "manufacturing_country",
    ],
  },
  { tabName: "approve_info", isOptional: true, entityName: ["remark", "approved_by"] },
];
