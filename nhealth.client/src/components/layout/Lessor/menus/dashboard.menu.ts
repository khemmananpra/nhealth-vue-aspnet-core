import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-dashboard",
  label: "menus.dashboard.title",
  icon: '<span class="material-symbols-outlined">dashboard</span>',
  visible: useStrore.isPermission(
    "portal_dashboard_overview_view", 
    "portal_dashboard_utilization_view", 
    "portal_dashboard_management_view",
    "portal_dashboard_operation_view"
  ),
  items: [
    {
      key: "lessor-dashboard-overview",
      label: "menus.dashboard.overview",
      to: { name: "lessor-dashboard-overview" },
      visible: useStrore.isPermission("portal_dashboard_overview_view"),
    },
    {
      key: "lessor-dashboard-utilization",
      label: "menus.dashboard.utilization",
      to: { name: "lessor-dashboard-utilization" },
      visible: useStrore.isPermission("portal_dashboard_utilization_view"),
    },
    {
      key: "lessor-dashboard-tableau-management",
      label: "menus.dashboard.management",
      to: { name: "lessor-dashboard-tableau-management" },
      visible: useStrore.isPermission("portal_dashboard_management_view"),
    },
    {
      key: "lessor-dashboard-tableau-operation",
      label: "menus.dashboard.operation",
      to: { name: "lessor-dashboard-tableau-operation" },
      visible: useStrore.isPermission("portal_dashboard_operation_view"),
    },

    { separator: true },
  ],
}) as MenuItem