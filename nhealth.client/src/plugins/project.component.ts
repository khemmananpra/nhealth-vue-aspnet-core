import SearchContentLayout from "@/components/content/FormSearch.vue";
import MyDataTable from "@/components/content/MyDataTable.vue";
import MyToast from "@/components/content/MyToastAlert.vue";
import FormField from "@/components/content/FormField.vue";
import UnAuthLayout from "@/components/layout/UnAuthLayout.vue";
import MyFileUpload from "@/components/content/UploadForm.vue";
import MySignature from "@/components/content/MySignature.vue";
import NoResultsFound from "@/components/content/NoResultsFound.vue";
import MobileTableCard from "@/components/content/MobileTableCard.vue";
import { App } from "vue";
import VueNavigationBar from "vue-navigation-bar";
import VueSweetalert2 from "vue-sweetalert2";
import NHealthPage from "@/components/layout/NHealthPage.vue";
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import NHealthToolbar from "@/components/layout/NHealthToolbar.vue";
import NHealthMenuButton from "@/components/layout/NHealthMenuButton.vue";
import NHealthSidebarLayout from "@/components/layout/NHealthSidebarLayout.vue";
import NHealthUserButton from "@/components/layout/NHealthUserButton.vue";
import NHealthBlockUI from "@/components/layout/NHealthBlockUI.vue";

// Product Component
import ProductCardView from "@/components/content/product/ProductCardView.vue";
import ProductStatus from "@/components/content/product/ProductStatus.vue";
import ProductOrderView from "@/components/content/product/ProductOrderView.vue";
// Asset Component
import AssestItemStatus from "@/components/content/assetitem/AssestItemStatus.vue";

import VueCalendarHeatmap from "vue3-calendar-heatmap";
//import { CalendarHeatmap } from "vue3-calendar-heatmap";

export function useLibComponent(app: App<Element>) {
  app.component("vue-navigation-bar", VueNavigationBar);

  app.use(VueSweetalert2, {
    confirmButtonColor: "#184483",
    cancelButtonColor: "#e83630",
  });
  app.use(VueCalendarHeatmap);
}

export function useComponent(app: App<Element>) {
  app.component("SearchContentLayout", SearchContentLayout);
  app.component("MyDataTable", MyDataTable);
  app.component("FormField", FormField);
  app.component("UnAuthLayout", UnAuthLayout);
  app.component("MyFileUpload", MyFileUpload);
  app.component("MySignature", MySignature);
  app.component("MyToast", MyToast);
  app.component("ProductCardView", ProductCardView);
  app.component("ProductStatus", ProductStatus);
  app.component("ProductOrderView", ProductOrderView);
  app.component("NoResultsFound", NoResultsFound);
  app.component("AssestItemStatus", AssestItemStatus);
  app.component("MobileTableCard", MobileTableCard);

  app.component("NHealthPage", NHealthPage);
  app.component("NHealthFooter", NHealthFooter);
  app.component("NHealthToolbar", NHealthToolbar);
  app.component("NHealthMenuButton", NHealthMenuButton);
  app.component("NHealthSidebarLayout", NHealthSidebarLayout);
  app.component("NHealthUserButton", NHealthUserButton);
  app.component("NHealthBlockUI", NHealthBlockUI);
  //app.component("CalendarHeatmap", CalendarHeatmap);
}
