export type GetInvoiceForLessorRes = {
  invoice_uuid?: string;
  invoice_no?: string;
  issue_date?: string;
  due_date?: string;
  hospital_uuid?: string;
  hospital_name?: string;
  order_uuid?: string;
  order_id?: string;
  sku_uuid?: string;
  sku_no?: string;
  amount?: string;
  status?: string;
  notification_status?: string;
}

// get list lessor

export type GetListForLessorReq = {
  order_id?: string;
  sku_no?: string;
  status?: string;
  issue_period?: string;
}

// send invoice

export type SendInvoiceReq = {
  "order_id"?: string,
  "sku_no"?: string,
  "issue_period"?: string,
  "status"?: string,
  "is_check_all"?: boolean,
  "uuids"?: string[]
}