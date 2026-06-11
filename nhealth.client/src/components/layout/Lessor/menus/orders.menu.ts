import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-order",
  label: "menus.order.title",
  icon: '<span class="material-symbols-outlined">list_alt</span>',
  visible: useStrore.isPermission("portal_rpt_order_history_view", "portal_rpt_return_product_view"),
  items: [
    {
      key: "lessor-order-history",
      label: "menus.order.orderHistory",
      to: { name: "lessor-order-history" },
      visible: useStrore.isPermission("portal_rpt_order_history_view"),
    },
    {
      key: "lessor-order-return-product",
      label: "menus.order.returnProduct",
      to: { name: "lessor-return-product" },
      visible: useStrore.isPermission("portal_rpt_return_product_view"),
    },

    { separator: true },
  ],
}) as MenuItem