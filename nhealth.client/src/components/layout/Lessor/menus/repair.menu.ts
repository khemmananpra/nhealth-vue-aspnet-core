import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-repair",
  label: "menus.repair.title",
  icon: '<span class="material-symbols-outlined">construction</span>',
  visible: useStrore.isPermission(
    "portal_repair_request_view",
    "portal_repair_work_order_view",
    "portal_repair_inspection_view",
    "portal_asset_repair_history_view",
  ),
  items: [
    {
      key: "lessor-repair-list",
      label: "menus.repair.request",
      to: { name: "lessor-asset-repair" },
      visible: useStrore.isPermission("portal_repair_request_view"),
    },
    {
      key: "lessor-repair-work-order-list",
      label: "menus.repair.work_order",
      to: { name: "lessor-asset-repair-work-order" },
      visible: useStrore.isPermission("portal_repair_work_order_view"),
    }, 
    {
      key: "lessor-repair-work-order-inspection-list",
      label: "menus.repair.inspection_approve",
      to: { name: "lessor-repair-inspection-approve" },
      visible: useStrore.isPermission("portal_repair_inspection_view"),
    },
    {
      key: "lessor-assets-repair-history",
      label: "menus.repair.repairHistory",
      to: { name: "lessor-asset-repair-history" },
      visible: useStrore.isPermission("portal_asset_repair_history_view"),
    },
    { separator: true },
  ],
}) as MenuItem