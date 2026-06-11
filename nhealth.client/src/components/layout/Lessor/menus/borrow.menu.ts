import { MenuItem } from "primevue/menuitem";
export const menu = (useStrore) => ({
  key: "lessor-borrow",
  label: "menus.borrow.title",
  icon: '<span class="material-symbols-outlined">bookmarks</span>',
  visible: useStrore.isPermission("portal_booking_view", "portal_borrow_asset_view"),
  items: [
    {
      key: "lessor-booking-asset",
      label: "menus.borrow.bookingAsset",
      to: { name: "lessor-booking-asset" },
      visible: useStrore.isPermission("portal_booking_view"),
    },
    {
      key: "lessor-booking-time-slot",
      label: "menus.borrow.bookingTimeSlot",
      to: { name: "lessor-booking-time-slot" },
      visible: useStrore.isPermission("portal_booking_view"),
    },
    {
      key: "lessor-borrow-follow",
      label: "menus.borrow.borrowReturnFollowUp",
      to: { name: "lessor-borrow-follow" },
      visible: useStrore.isPermission("portal_borrow_asset_view"),
    },

    { separator: true },
  ],
}) as MenuItem