import { MenuItem } from "primevue/menuitem";
export const menu = (useStrore) => ({
  key: "lessor-assets",
  label: "menus.assets.title",
  icon: '<span class="material-symbols-outlined">inventory</span>',
  visible: useStrore.isPermission("portal_asset_list_view", "portal_asset_management_view", "portal_asset_pool_tag_view"),
  expanded: true,
  items: [
    {
      key: "lessor-assets-list",
      label: "menus.assets.assetsList",
      to: { name: "lessor-asset-list" },
      visible: useStrore.isPermission("portal_asset_list_view"),
    },
    {
      key: "lessor-asset-management-list",
      label: "menus.assets.assetManagementList",
      to: { name: "lessor-asset-management-list" },
      visible: useStrore.isPermission("portal_asset_management_view"),
    },
    {
      key: "lessor-assets-upload",
      label: "menus.assets.assetsUpload",
      to: { name: "lessor-asset-upload" },
      visible: useStrore.isPermission("portal_asset_upload"),
    },
    {
      key: "lessor-assets-job",
      label: "menus.assets.assetsJob",
      to: { name: "lessor-asset-job" },
      visible: useStrore.isPermission("portal_asset_job_view"),
    },
    {
      key: "lessor-assets-pool-and-tag",
      label: "menus.assets.assetsPoolAndTag",
      to: { name: "lessor-asset-pool-and-tag" },
      visible: useStrore.isPermission("portal_asset_pool_tag_view"),
    },
    {
      key: "lessor-assets-print-qr-code",
      label: "menus.assets.assetsPrintQrCode",
      to: { name: "lessor-asset-print-qr-code" },
      visible: useStrore.isPermission("portal_asset_pool_tag_view"),
    },
    // {
    //   key: "lessor-assets-repair-history",
    //   label: "menus.assets.assetsRepairHistory",
    //   to: { name: "lessor-asset-repair-history" },
    //   visible: useStrore.isPermission("portal_asset_repair_history_view"),
    // },
    {
      key: "lessor-assets-draft",
      label: "menus.assets.assetsDraft",
      to: { name: "lessor-asset-draft" },
      visible: useStrore.isPermission("portal_asset_draft_view"),
    },
    {
      key: "lessor-assets-draft",
      label: "menus.assets.assetsDraftUpload",
      to: { name: "lessor-asset-draft-upload" },
      visible: useStrore.isPermission("portal_asset_draft_add"),
    },
    {
      key: "lessor-assets-draft-job",
      label: "menus.assets.assetsDraftJob",
      to: { name: "lessor-asset-draft-jobs" },
      visible: useStrore.isPermission("portal_asset_draft_view"),
    },
    // {
    //   key: "lessor-assets-management",
    //   label: "Asset Management ",
    //   to: { name: "lessor-asset-management" },
    // },


    { separator: true },
  ],
}) as MenuItem