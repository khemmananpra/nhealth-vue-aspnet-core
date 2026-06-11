import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-pm-cal",
  label: "menus.pm_cal.title",
  icon: '<span class="material-symbols-outlined">planner_review</span>',
  visible: useStrore.isPermission(
    "portal_upload_pm_cal_plan", 
    "portal_pm_cal_plan_job_view", 
    "portal_pm_cal_plan_view",
    "portal_pm_cal_work_order_view",
    "portal_pm_cal_work_order_manage_view",
  ),
  items: [
    {
      key: "lessor-pm-cal-list",
      label: "menus.pm_cal.plan-list",
      to: { name: "lessor-pm-cal-list" },
      visible: useStrore.isPermission("portal_pm_cal_plan_view"),
    },
    {
      key: "lessor-pm-cal-upload-plan",
      label: "menus.pm_cal.upload_plan",
      to: { name: "lessor-pm-cal-upload-plan" },
      visible: useStrore.isPermission("portal_upload_pm_cal_plan"),
    },
    {
      key: "lessor-pm-cal-jobs-plan",
      label: "menus.pm_cal.jobs_plan",
      to: { name: "lessor-pm-cal-jobs-plan" },
      visible: useStrore.isPermission("portal_pm_cal_plan_job_view"),
    },
    {
      key: "lessor-pm-cal-work_order",
      label: "menus.pm_cal.work_order",
      to: { name: "lessor-pm-cal-work-order" },
      visible: useStrore.isPermission("portal_pm_cal_work_order_view"),
    },
    {
      key: "lessor-pm-cal-work-order-management",
      label: "menus.pm_cal.work_order_management",
      to: { name: "lessor-pm-cal-work-order-management" },
      visible: useStrore.isPermission("portal_pm_cal_work_order_manage_view"),
    },
    {
      key: "lessor-pm-cal-work-order-approvement",
      label: "menus.pm_cal.work_order_approvement",
      to: { name: "lessor-pm-cal-work-order-approvement" },
      visible: useStrore.isPermission("portal_pm_work_order_approval_view"),
    },

    { separator: true },
  ],
}) as MenuItem