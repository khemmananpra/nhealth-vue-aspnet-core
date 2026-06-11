import { MenuItem } from "primevue/menuitem";
// import { useUserStore } from "@/stores/user.store";
// const useStrore = useUserStore();
export const menu = (useStrore) => ({
  key: "lessor-master",
  label: "menus.master.title",
  icon: '<span class="material-symbols-outlined">key</span>',
  visible: useStrore.isPermission(
    "portal_building_view",
    "portal_department_view",
    "portal_asset_status_internal_view",
    "portal_internal_approval_view",
    "portal_vendor_view",
    "portal_tooling_view",
    "portal_teams_view",
  ),
  expanded: true,
  items: [
    // { title: "ตึก/Building", },
    {
      key: "lessor-master-building",
      label: "menus.master.building",
      to: { name: "lessor-master-building" },
      visible: useStrore.isPermission("portal_building_view"),
    },
    {
      key: "lessor-master-department",
      label: "menus.master.department",
      to: { name: "lessor-master-department" },
      visible: useStrore.isPermission("portal_department_view"),
    },
    {
      key: "lessor-master-asset-status-internal",
      label: "menus.master.assetStatusInternal",
      to: { name: "lessor-master-asset-status-internal" },
      visible: useStrore.isPermission("portal_asset_status_internal_view"),
    },
    {
      key: "lessor-master-internal-approval",
      label: "menus.master.internalApproval",
      to: { name: "lessor-master-internal-approval" },
      visible: useStrore.isPermission("portal_internal_approval_view"),
    },
    {
      key: "lessor-master-vendor",
      label: "menus.master.vendor",
      to: { name: "lessor-master-vendor" },
      visible: useStrore.isPermission("portal_vendor_view"),
    },
    {
      key: "lessor-master-tooling",
      label: "menus.master.tooling",
      to: { name: "lessor-master-tooling" },
      visible: useStrore.isPermission("portal_tooling_view"),
    },
    {
      key: "lessor-master-team",
      label: "menus.master.team",
      to: { name: "lessor-master-team" },
      visible: useStrore.isPermission("portal_teams_view"),
    },


    { separator: true },
  ],
}) as MenuItem