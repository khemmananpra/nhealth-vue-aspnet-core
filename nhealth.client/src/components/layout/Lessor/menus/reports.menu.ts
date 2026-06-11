import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-report",
  label: "menus.report.title",
  icon: '<span class="material-symbols-outlined">description</span>',
  visible: useStrore.isPermission(
    "portal_report_total_repair_jobs_by_year_view", 
    "portal_repair_status_report_view",
    "portal_borrow_asset_view", 
    "portal_pm_cal_annual_maintenance_schedule_view",
    "portal_pm_cal_monthly_tools_report_view",
    "portal_pm_cal_pending_report_view",
    "portal_pm_cal_all_status_report_view",
    "portal_pm_cal_work_order_ncer_report_view",
    "portal_repair_cost_by_dept_view",
    "portal_repair_cost_by_asset_view",
    "portal_decommission_by_repair_cost_view",
    "portal_pm_cal_temp_report_view",
  ),
  items: [
    {
      key: "lessor-borrow-report",
      label: "menus.borrow.title",
      // icon: '<span class="material-symbols-outlined">description</span>',
      visible: useStrore.isPermission(
        "portal_borrow_asset_view"
      ),
      class:"nhealth-submenu sub-1",
      items: [ 
        {
          key: "lessor-borrow-report-summary",
          label: "menus.borrow.borrowReport",
          to: { name: "lessor-borrow-report-summary" },
          visible: useStrore.isPermission("portal_borrow_asset_view"),
        },
        {
          key: "lessor-borrow-report-equipment-pool-summary",
          label: "menus.borrow.reportSummaryPerformance",
          to: { name: "lessor-borrow-report-equipment-pool-summary" },
          visible: useStrore.isPermission("portal_borrow_asset_view"),
        },
      ]
    },
    {
      key: "lessor-repair-report",
      label: "menus.assets.assetsRepair",
      // icon: '<span class="material-symbols-outlined">description</span>',
      visible: useStrore.isPermission(
        "portal_report_total_repair_jobs_by_year_view", 
        "portal_repair_status_report_view",
        "portal_repair_cost_by_dept_view",
        "portal_repair_cost_by_asset_view",
        "portal_decommission_by_repair_cost_view",
      ),
      class:"nhealth-submenu sub-1",
      items: [ 
        {
          key: "lessor-report-total-repair-jobs-by-year",
          label: "menus.report.totalRepairByYear",
          to: { name: "lessor-report-total-repair-jobs-by-year" },
          visible: useStrore.isPermission("portal_report_total_repair_jobs_by_year_view"),
        },
        {
          key: "lessor-report-repair-status",
          label: "menus.report.repairStatus",
          to: { name: "lessor-report-repair-status" },
          visible: useStrore.isPermission("portal_repair_status_report_view"),
        },
        {
          key: "lessor-report-repair-temp",
          label: "menus.report.repairTemp",
          to: { name: "lessor-report-repair-temp" },
        },
        {
          key: "lessor-report-repair-cost-by-department",
          label: "menus.report.repairCostByDepartment",
          to: { name: "lessor-report-repair-cost-by-department" },
          visible: useStrore.isPermission("portal_repair_cost_by_dept_view"),
        },
        {
          key: "lessor-report-repair-cost-by-asset",
          label: "menus.report.repairCostByAsset",
          to: { name: "lessor-report-repair-cost-by-asset" },
          visible: useStrore.isPermission("portal_repair_cost_by_asset_view"),
        },
        {
          key: "lessor-report-decommission-by-repair-cost",
          label: "menus.report.decommissionByRepairCost",
          to: { name: "lessor-report-decommission-by-repair-cost" },
          visible: useStrore.isPermission("portal_decommission_by_repair_cost_view"),
        },

      ]
    },
    {
      key: "lessor-pmcal-report",
      label: "menus.pm_cal.title",
      visible: useStrore.isPermission(
        "portal_pm_cal_annual_maintenance_schedule_view",
        "portal_pm_cal_monthly_tools_report_view",
        "portal_pm_cal_pending_report_view",
        "portal_pm_cal_all_status_report_view",
        "portal_pm_cal_work_order_ncer_report_view",
        "portal_pm_cal_temp_report_view"
      ),
      class:"nhealth-submenu sub-1",
      items: [ 
        {
          key: "lessor-report-pmcal-temp",
          label: "menus.report.pmcalTemp",
          to: { name: "lessor-report-pmcal-temp" },
          visible: useStrore.isPermission("portal_pm_cal_temp_report_view"),
        },
        // {
        //   key: "lessor-report-annual-maintenance-schedule",
        //   label: "menus.report.annualMaintenanceSchedule",
        //   to: { name: "lessor-report-annual-maintenance-schedule" },
        //   visible: useStrore.isPermission("portal_pm_cal_annual_maintenance_schedule_view"),
        // },
        {
          key: "lessor-report-annual-maintenance-schedule",
          label: "menus.report.annualMaintenanceSchedule",
          to: { name: "lessor-report-annual-maintenance-schedule" },
          visible: useStrore.isPermission("portal_pm_cal_annual_maintenance_schedule_view"),
        },
        {
          key: "lessor-report-pmcal-monthly-tools",
          label: "menus.report.pmcalMonthlyTools",
          to: { name: "lessor-report-pmcal-monthly-tools" },
          visible: useStrore.isPermission("portal_pm_cal_monthly_tools_report_view"),
        },
        {
          key: "lessor-report-pmcal-pending",
          label: "menus.report.pmcalPending",
          to: { name: "lessor-report-pmcal-pending" },
          visible: useStrore.isPermission("portal_pm_cal_pending_report_view"),
        },
        {
          key: "lessor-report-pmcal-all-status",
          label: "menus.report.pmcalAllStatus",
          to: { name: "lessor-report-pmcal-all-status" },
          visible: useStrore.isPermission("portal_pm_cal_all_status_report_view"),
        },
        {
          key: "lessor-report-work-order-to-ncer",
          label: "menus.report.exportWorkOrderToNcer",
          to: { name: "lessor-report-work-order-to-ncer" },
          visible: useStrore.isPermission("portal_pm_cal_work_order_ncer_report_view"),
        },
      ]
    },


    { separator: true },
  ],
}) as MenuItem