import { computed } from 'vue';
import { MenuItem } from "primevue/menuitem";
import { useUserStore } from "@/stores/user.store";
const useStrore = useUserStore();

export const menus = computed((): MenuItem[] => {
  return [
  {
    key: "renter-order",
    label: "menus.order.title",
    icon: '<span class="material-symbols-outlined">list_alt</span>',
    visible: useStrore.isPermission("portal_return_view", "portal_order_history_view"),
    items: [
      {
        key: "renter-order-history",
        label: "menus.order.orderHistory",
        to: { name: "renter-order-history" },
        visible: useStrore.isPermission("portal_order_history_view"),
      },
      {
        key: "renter-order-return-product",
        label: "menus.order.returnProduct",
        to: { name: "renter-return" },
        visible: useStrore.isPermission("portal_return_view"),
      },

      { separator: true },
    ],
  },
  // {
  //   key: "renter-invoices",
  //   label: "Invoices",
  //   icon: '<span class="material-symbols-outlined">request_quote</span>',
  //   to: { name: "renter-invoices" },
  // },
];
})