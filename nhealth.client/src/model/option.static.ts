import { Option } from "@/services/model/common.model";

export const assetStatusOption: Option[] = [
  { code: "active", name: "Active" },
  { code: "inactive", name: "Inactive" },
  //{ code: "draft", name: "Draft" },
  // { code: "defactive", name: "Defactive" },
  // { code: "wait_decom", name: "Wait decom" },
  // { code: "decommission", name: "Decommission" },
  // { code: "active_ready_to_sell", name: "Active-ready to sell" },
  // { code: "missing", name: "Missing" },
  // { code: "plan_to_replace", name: "Plan to replace" },
  // { code: "demo", name: "Demo" },
  // { code: "ready_to_demo", name: "Ready to Demo" },
  // { code: "start_sell_service", name: "Start Sell Service" },
];

export const riskLevelOption: Option[] = [
  { code: "low", name: "Low" },
  { code: "medium", name: "Medium" },
  { code: "high", name: "High" },
];

export const orderStatusOption: Option[] = [
  { code: "ready_to_ship", name: "Ready to ship" },
  { code: "out_for_delivery", name: "Medium" },
  { code: "on_hold", name: "On Hold" },
  { code: "received", name: "Received" },
  { code: "to_return", name: "To Return" },
  { code: "completed", name: "Completed" },
];
