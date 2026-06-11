import { computed } from "vue";
import { MenuItem } from "primevue/menuitem";

import { menu as masters } from "./menus/master.menu";
import { menu as approve } from "./menus/approve.menu";
import { menu as assets } from "./menus/assets.menu";
import { menu as products } from "./menus/products.menu";
import { menu as orders } from "./menus/orders.menu";
import { menu as system } from "./menus/system.menu";
import { menu as dashboard } from "./menus/dashboard.menu";
import { menu as borrow } from "./menus/borrow.menu";
import { menu as pmcal } from "./menus/pm-cal.menu";
import { menu as repair } from "./menus/repair.menu";
import { menu as reports } from "./menus/reports.menu";

import { useUserStore } from "@/stores/user.store";
const useStrore = useUserStore();

export const menus = computed((): MenuItem[] => {
  return [
    {...masters(useStrore)},
    {...approve(useStrore)},
    {...assets(useStrore)},
    {...products(useStrore)},
    {...orders(useStrore)},
    {...system(useStrore)},
    {...dashboard(useStrore)},
    {...borrow(useStrore)},
    {...reports(useStrore)},
    {...pmcal(useStrore)},
    {...repair(useStrore)},
    // {
    //   key: "lessor-invoices",
    //   label: "Invoices",
    //   icon: "<span class=\"material-symbols-outlined\">request_quote</span>",
    //   to: { name: "lessor-invoices" }
    // }
  ];
});
