import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-product",
  label: "menus.product.title",
  icon: '<span class="material-symbols-outlined">inventory</span>',
  visible: useStrore.isPermission("portal_product_upload", "portal_product_job_view", "portal_product_view"),
  items: [
    {
      key: "lessor-product-upload",
      label: "menus.product.productUpload",
      to: { name: "lessor-product-upload" },
      visible: useStrore.isPermission("portal_product_upload"),
    },
    {
      key: "lessor-product-job",
      label: "menus.product.productJob",
      to: { name: "lessor-product-job" },
      visible: useStrore.isPermission("portal_product_job_view"),
    },
    {
      key: "lessor-product-list",
      label: "menus.product.productList",
      to: { name: "lessor-product-list" },
      visible: useStrore.isPermission("portal_product_view"),
    },

    { separator: true },
  ],
}) as MenuItem