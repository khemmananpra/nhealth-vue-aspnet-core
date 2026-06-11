import { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
  {
    path: "/serviceportal",
    name: "lessor-scope",
    meta: { require_auth: true },
    component: () => import("@/components/layout/Lessor/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "lessor-home",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/lessor/Home.vue"),
      },
      {
        path: "building",
        name: "lessor-master-building",
        component: () => import("@/views/lessor/building/List.vue"),
      },
      {
        path: "building/:mode/:id?",
        name: "lessor-master-building-form",
        component: () => import("@/views/lessor/building/AddEdit.vue"),
      },
      {
        path: "department",
        name: "lessor-master-department",
        component: () => import("@/views/lessor/department/List.vue"),
      },
      {
        path: "department/:mode/:id?",
        name: "lessor-master-department-form",
        component: () => import("@/views/lessor/department/AddEdit.vue"),
      },
      {
        path: "sub-department/:mode/:dept/:id?",
        name: "lessor-master-sub-department-form",
        component: () => import("@/views/lessor/sub-department/AddEdit.vue"),
      },
      {
        path: "assets",
        name: "lessor-asset-management",
        component: () => import("@/views/lessor/asset/AssetManagement/Index.vue"),
      },
      {
        path: "assets/detail/:detail",
        name: "lessor-asset-management-detail",
        component: () => import("@/views/lessor/asset/AssetManagement/AssetItemsDetail.vue"),
      },
      {
        path: "assets/:mode/:param?",
        name: "lessor-asset-management-form",
        component: () => import("@/views/lessor/asset/AssetManagement/AssetItemsForm.vue"),
      },
      {
        path: "product/upload",
        name: "lessor-product-upload",
        component: () => import("@/views/lessor/product-upload/Index.vue"),
      },
      {
        path: "product/job",
        name: "lessor-product-job",
        component: () => import("@/views/lessor/product-job/Index.vue"),
      },
      {
        path: "product",
        name: "lessor-product-list",
        component: () => import("@/views/lessor/product/Index.vue"),
      },
      {
        path: "product/:mode/:id?",
        name: "lessor-product-form",
        component: () => import("@/views/lessor/product/Form.vue"),
      },
      {
        path: "order-history",
        name: "lessor-order-history",
        component: () => import("@/views/lessor/order-history/Index.vue"),
      },
      {
        path: "order-history/detail/:id",
        name: "lessor-order-history-detail",
        component: () => import("@/views/lessor/order-history/Detail.vue"),
      },
      {
        path: "return-product",
        name: "lessor-return-product",
        component: () => import("@/views/lessor/return-product/Index.vue"),
      },
      {
        path: "return-product/detail/:id",
        name: "lessor-return-product-detail",
        component: () => import("@/views/lessor/return-product/Detail.vue"),
      },
      {
        path: "invoices",
        name: "lessor-invoices",
        component: () => import("@/views/lessor/invoice/Index.vue"),
      },
      {
        path: "vendor",
        name: "lessor-master-vendor",
        component: () => import("@/views/lessor/vendor/List.vue"),
      },
      {
        path: "vendor/:mode/:id?",
        name: "lessor-master-vendor-form",
        component: () => import("@/views/lessor/vendor/AddEdit.vue"),
      },
      {
        path: "asset-list",
        name: "lessor-asset-list",
        component: () => import("@/views/lessor/asset/AssetList/Index.vue"),
      },
      {
        path: "asset-management-list",
        name: "lessor-asset-management-list",
        component: () => import("@/views/lessor/asset/AssetManagement/AssetItemsDetail.vue"),
      },
      {
        path: "user",
        name: "lessor-system-user",
        component: () => import("@/views/lessor/user/List.vue"),
      },
      {
        path: "user/:mode/:id?",
        name: "lessor-system-user-form",
        component: () => import("@/views/lessor/user/AddEdit.vue"),
      },
      {
        path: "dashboard/overview",
        name: "lessor-dashboard-overview",
        component: () => import("@/views/lessor/dashboard/Overview.vue"),
      },
      {
        path: "dashboard/utilization",
        name: "lessor-dashboard-utilization",
        component: () => import("@/views/lessor/dashboard/Utilization.vue"),
      },
      {
        path: "dashboard/tableau-management",
        name: "lessor-dashboard-tableau-management",
        component: () => import("@/views/lessor/dashboard/Management.vue"),
      },
      {
        path: "dashboard/tableau-operation",
        name: "lessor-dashboard-tableau-operation",
        component: () => import("@/views/lessor/dashboard/Operation.vue"),
      },
      {
        path: "asset-status-internal",
        name: "lessor-master-asset-status-internal",
        component: () => import("@/views/lessor/asset-status-internal/List.vue"),
      },
      {
        path: "asset-status-internal/:mode/:id?",
        name: "lessor-master-asset-status-internal-form",
        component: () => import("@/views/lessor/asset-status-internal/Form.vue"),
      },
      {
        path: "asset-upload",
        name: "lessor-asset-upload",
        component: () => import("@/views/lessor/asset/AssetUpload/Index.vue"),
      },
      {
        path: "asset-job",
        name: "lessor-asset-job",
        component: () => import("@/views/lessor/asset/AssetJob/Index.vue"),
      },
      {
        path: "asset-print-qr-code",
        name: "lessor-asset-print-qr-code",
        component: () => import("@/views/lessor/asset/AssetPrintQrCode/Index.vue"),
      },
      {
        path: "booking-asset",
        name: "lessor-booking-asset",
        component: () => import("@/views/lessor/borrow/booking-asset/Index.vue"),
      },
      {
        path: "booking-asset/:mode/:param?",
        name: "lessor-booking-asset-form",
        component: () => import("@/views/lessor/borrow/booking-asset/Form.vue"),
      },
      {
        path: "booking-time-slot",
        name: "lessor-booking-time-slot",
        component: () => import("@/views/lessor/borrow/booking-time-slot/Index.vue"),
      },
      {
        path: "booking-time-slot/:mode/:param?",
        name: "lessor-booking-time-slot-form",
        component: () => import("@/views/lessor/borrow/booking-time-slot/Form.vue"),
      },
      {
        path: "borrow-follow",
        name: "lessor-borrow-follow",
        component: () => import("@/views/lessor/borrow/borrow-follow/Index.vue"),
      },
      {
        path: "borrow-follow-delivery/:mode/:param?",
        name: "lessor-borrow-follow-delivery",
        component: () => import("@/views/lessor/borrow/borrow-follow/Delivery.vue"),
      },
      {
        path: "borrow-follow-prepare/:mode/:param?",
        name: "lessor-borrow-follow-prepare",
        component: () => import("@/views/lessor/borrow/borrow-follow/Prepare.vue"),
      },
      {
        path: "borrow-follow-return/:mode/:param?",
        name: "lessor-borrow-follow-return",
        component: () => import("@/views/lessor/borrow/borrow-follow/Return.vue"),
      },
      {
        path: "asset-pool-and-tag",
        name: "lessor-asset-pool-and-tag",
        component: () => import("@/views/lessor/asset/AssetPoolAndTag/Index.vue"),
      },
      {
        path: "borrow-follow-detail/:mode/:param?",
        name: "lessor-borrow-follow-detail",
        component: () => import("@/views/lessor/borrow/borrow-follow/Detail.vue"),
      },
      {
        path: "role-permission",
        name: "lessor-system-role-permission",
        component: () => import("@/views/lessor/role-permission/List.vue"),
      },
      {
        path: "role-permission/:mode/:id?",
        name: "lessor-system-role-permission-form",
        component: () => import("@/views/lessor/role-permission/Form.vue"),
      },
      {
        path: "internal-approval",
        name: "lessor-master-internal-approval",
        component: () => import("@/views/lessor/internal-approval/Index.vue"),
      },
      {
        path: "internal-approval/:mode/:id?",
        name: "lessor-master-internal-approval-form",
        component: () => import("@/views/lessor/internal-approval/Form.vue"),
      },
      {
        path: "approval-delivery",
        name: "lessor-approval-delivery",
        component: () => import("@/views/lessor/approval/ApprovalDelivery/Index.vue"),
      },
      {
        path: "approval-delivery/:mode/:id?",
        name: "lessor-approval-delivery-form",
        component: () => import("@/views/lessor/approval/ApprovalDelivery/Form.vue"),
      },
      {
        path: "asset/services/pm-cal/:channel?",
        name: "lessor-asset-services-pm-cal",
        component: () => import("@/views/lessor/asset/AssetServices/PmCalForm.vue"),
      },
      {
        path: "asset/services/repair/:channel?",
        name: "lessor-asset-services-repair",
        component: () => import("@/views/lessor/asset/AssetServices/RepairForm.vue"),
      },
      {
        path: "borrow-report-summary",
        name: "lessor-borrow-report-summary",
        component: () => import("@/views/lessor/borrow/borrow-report/Summary.vue"),
      },
      {
        path: "borrow-report-equipment-pool-summary",
        name: "lessor-borrow-report-equipment-pool-summary",
        component: () => import("@/views/lessor/borrow/borrow-report/EquipmentPoolSummary.vue"),
      },
      {
        path: "report-total-repair-jobs-by-year",
        name: "lessor-report-total-repair-jobs-by-year",
        component: () => import("@/views/lessor/report/repair/TotalRepairJobs.vue"),
      },
      {
        path: "report-repair-status",
        name: "lessor-report-repair-status",
        component: () => import("@/views/lessor/report/repair/RepairStatus.vue"),
      },
      {
        path: "report-repair-temp",
        name: "lessor-report-repair-temp",
        component: () => import("@/views/lessor/report/repair/RepaireTemp.vue"),
      },
      {
        path: "report-pmcal-temp",
        name: "lessor-report-pmcal-temp",
        component: () => import("@/views/lessor/report/repair/PmCalTemp.vue"),
      },
      {
        path: "tooling",
        name: "lessor-master-tooling",
        component: () => import("@/views/lessor/tooling/List.vue"),
      },
      {
        path: "tooling/:mode/:id?",
        name: "lessor-master-tooling-form",
        component: () => import("@/views/lessor/tooling/Form.vue"),
      },
      {
        path: "pm-cal/upload-plan",
        name: "lessor-pm-cal-upload-plan",
        component: () => import("@/views/lessor/pm-cal/upload-plan/Index.vue"),
      },
      {
        path: "pm-cal/plan",
        name: "lessor-pm-cal-list",
        component: () => import("@/views/lessor/pm-cal/Index.vue"),
      },
      {
        path: "pm-cal/plan-form/:mode/:id?",
        name: "lessor-pm-cal-plan-form",
        component: () => import("@/views/lessor/pm-cal/Form.vue"),
      },
      {
        path: "pm-cal/jobs-plan",
        name: "lessor-pm-cal-jobs-plan",
        component: () => import("@/views/lessor/pm-cal/jobs-plan/Index.vue"),
      },
      {
        path: "pm-cal/work-order",
        name: "lessor-pm-cal-work-order",
        component: () => import("@/views/lessor/pm-cal/work-order/Index.vue"),
      },
      {
        path: "pm-cal/work-order/detail/:parm",
        name: "lessor-pm-cal-work-order-detail",
        component: () => import("@/views/lessor/pm-cal/work-order/Detail.vue"),
      },
      {
        path: "pm-cal/work-order/create",
        name: "lessor-pm-cal-work-order-create",
        component: () => import("@/views/lessor/pm-cal/work-order/Form.vue"),
      },
      {
        path: "report-repair-cost-by-department",
        name: "lessor-report-repair-cost-by-department",
        component: () => import("@/views/lessor/report/repair/cost-by-department/RepairCostByDepartment.vue"),
      },
      {
        path: "report-repair-cost-by-department/:mode/:data?",
        name: "lessor-report-repair-cost-by-department-detail",
        component: () => import("@/views/lessor/report/repair/cost-by-department/RepairCostByDepartmentDetail.vue"),
      },
      {
        path: "report-repair-cost-by-asset",
        name: "lessor-report-repair-cost-by-asset",
        component: () => import("@/views/lessor/report/repair/RepairCostByAsset.vue"),
      },
      {
        path: "report-decommission-by-repair-cost",
        name: "lessor-report-decommission-by-repair-cost",
        component: () => import("@/views/lessor/report/repair/DecommissionByRepairCost.vue"),
      },
      // {
      //   path: "report-annual-maintenance-schedule",
      //   name: "lessor-report-annual-maintenance-schedule",
      //   component: () => import("@/views/lessor/report/pm-cal/AnnualMaintenanceSchedule.vue"),
      // },
      {
        path: "team",
        name: "lessor-master-team",
        component: () => import("@/views/lessor/team/List.vue"),
      },
      {
        path: "team/request",
        name: "lessor-master-team-request",
        component: () => import("@/views/lessor/team/AddEdit.vue"),
      },
      {
        path: "report-pmcal-monthly-tools",
        name: "lessor-report-pmcal-monthly-tools",
        component: () => import("@/views/lessor/report/pm-cal/MonthlyTools.vue"),
      },
      {
        path: "report-pmcal-pending",
        name: "lessor-report-pmcal-pending",
        component: () => import("@/views/lessor/report/pm-cal/PmCalPending.vue"),
      },
      {
        path: "report-pmcal-all-status",
        name: "lessor-report-pmcal-all-status",
        component: () => import("@/views/lessor/report/pm-cal/PmCalAllStatus.vue"),
      },
      {
        path: "pm-cal/work-order-management",
        name: "lessor-pm-cal-work-order-management",
        component: () => import("@/views/lessor/pm-cal/work-order-management/Index.vue"),
      },
      {
        path: "pm-cal/work-order-management/:action/:code",
        name: "lessor-pm-cal-work-order-management-form",
        component: () => import("@/views/lessor/pm-cal/work-order-management/Form.vue"),
      },
      {
        path: "pm-cal/work-order-approvement",
        name: "lessor-pm-cal-work-order-approvement",
        component: () => import("@/views/lessor/pm-cal/work-order-approvement/Index.vue"),
      },
      {
        path: "report-pmcal-annual-maintenance-schedule",
        name: "lessor-report-annual-maintenance-schedule",
        component: () => import("@/views/lessor/report/pm-cal/AnnualMaintenanceScheduleNew.vue"),
      },
      {
        path: "report-work-order-to-ncer",
        name: "lessor-report-work-order-to-ncer",
        component: () => import("@/views/lessor/report/pm-cal/ExportWorkOrderToNCer.vue"),
      },
      {
        path: "assets-draft",
        name: "lessor-asset-draft",
        component: () => import("@/views/lessor/asset/AssetDraft/Index.vue"),
      }, 
      {
        path: "assets-draft/:mode/:id?",
        name: "lessor-asset-draft-form",
        component: () => import("@/views/lessor/asset/AssetDraft/AssetDraftForm.vue"),
      },
      {
        path: "assets-draft/upload",
        name: "lessor-asset-draft-upload",
        component: () => import("@/views/lessor/asset/AssetDraft/AssetDraftUpload.vue"),
      },
      {
        path: "assets-draft/jobs",
        name: "lessor-asset-draft-jobs",
        component: () => import("@/views/lessor/asset/AssetDraftJob/Index.vue"),
      },

      // #region Asset Repair
      {
        path: "repair",
        name: "lessor-asset-repair",
        component: () => import("@/views/lessor/repair/request/Index.vue"),
      },
      {
        path: "repair/request-asset/:code",
        name: "lessor-asset-repair-asset-form",
        component: () => import("@/views/lessor/repair/request/FormAssetRepair.vue"),
      },
      {
        path: "repair/request-component",
        name: "lessor-asset-repair-component-form",
        component: () => import("@/views/lessor/repair/request/FormComponentRepair.vue"),
      },
      // #endregion

      // #region Asset Repair Work Order
      {
        path: "repair/work-order",
        name: "lessor-asset-repair-work-order",
        component: () => import("@/views/lessor/repair/work-order/Index.vue"),
      },
      {
        path: "repair/work-order/:mode/:code",
        name: "lessor-asset-repair-work-order-form",
        component: () => import("@/views/lessor/repair/work-order/Form.vue"),
      }, 
      {
        path: "asset-repair/history",
        name: "lessor-asset-repair-history",
        component: () => import("@/views/lessor/repair/history/RepairHistory.vue"),
      },
      // #endregion

      // #region Asset Repair Inspection
      {
        path: "repair/inspection/approve",
        name: "lessor-repair-inspection-approve",
        component: () => import("@/views/lessor/repair/inspection-approve/Index.vue"),
      },
      {
        path: "repair/inspection/approve/:code",
        name: "lessor-repair-inspection-approve-form",
        component: () => import("@/views/lessor/repair/inspection-approve/Form.vue"),
      },
      // #endregion
    ],
  },
  {
    path: "/serviceportal/asset/services",
    name: "lessor-asset-services",
    meta: { require_auth: true },
    component: () => import("@/components/layout/Lessor/MainServiceLayout.vue"),
    children: [
      {
        path: "",
        name: "lessor-asset-services-home",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/lessor/asset/AssetServices/Index.vue"),
      },
    ],
    // component: () => import("@/views/lessor/asset/AssetServices/Index.vue"),
  },
];
