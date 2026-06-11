import { MenuItem } from "primevue/menuitem";
export const menu = (useStrore) => ({
  key: "lessor-approval",
  label: "menus.approval.title",
  icon: '<span class="material-symbols-outlined">approval</span>',
  visible: useStrore.isPermission("portal_delivery_approval_view"),
  items: [
    {
      key: "lessor-approval-delivery",
      label: "menus.approval.approvalDelivery",
      to: { name: "lessor-approval-delivery" },
      visible: useStrore.isPermission("portal_delivery_approval_view"),
    },


    { separator: true },
  ],
}) as MenuItem