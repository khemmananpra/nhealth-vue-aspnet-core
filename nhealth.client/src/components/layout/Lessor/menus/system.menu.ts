import { MenuItem } from "primevue/menuitem";

export const menu = (useStrore) => ({
  key: "lessor-system",
  label: "menus.system.title",
  icon: '<span class="material-symbols-outlined">settings</span>',
  visible: useStrore.isPermission("portal_sub_user_view"),
  items: [
    {
      key: "lessor-system-user",
      label: "menus.system.user",
      to: { name: "lessor-system-user" },
      visible: useStrore.isPermission("portal_sub_user_view"),
    },
    {
      key: "lessor-system-role-permission",
      label: "menus.system.role",
      to: { name: "lessor-system-role-permission" },
      visible: useStrore.isPermission("portal_sub_user_view"),
    },

    { separator: true },
  ],
}) as MenuItem