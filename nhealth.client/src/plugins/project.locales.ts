import { App } from "vue"; 
import { createI18n } from "vue-i18n";
import messages from "@intlify/unplugin-vue-i18n/messages";

import menus  from "../locales/menus.locales";
import master from "../locales/master.locales";
import approval from "../locales/approval.locales";
import assets from "../locales/assets.locales";
import products  from "../locales/products.locales";
import order from "../locales/order.locales";
import system from "../locales/system.locales";
import dashboard from "../locales/dashboard.locales";
import borrow from "../locales/borrow.locales";
import common from "../locales/common.locales";
import network_group from "../locales/network-group.locales";
import report from "@/locales/report.locales";
import pm_cal from "@/locales/pm-cal.locales";
import repair from "@/locales/repair.locales";
import popup from "@/locales/popups.locales";
 
const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: "en",
  fallbackLocale: "en",
  availableLocales: [{ name: "English", code: "en"}, {name:"Thai", code:"th" }],
  messages: { 
    en: { 
      ...messages.en,
      menus: menus.en,
      master: master.en,
      assets: assets.en,
      approval: approval.en,
      products: products.en,
      order: order.en,
      system: system.en,
      dashboard: dashboard.en,
      borrow: borrow.en,
      cm: common.en,
      network_group: network_group.en,
      report: report.en,
      pm_cal: pm_cal.en,
      repair: repair.en,
      popup: popup.en,
    },
    th: {
      ...messages.th,
      menus: menus.th,
      master: master.th,
      assets: assets.th,
      approval: approval.th,
      products: products.th,
      order: order.th,
      system: system.th,
      dashboard: dashboard.th,
      borrow: borrow.th,
      cm: common.th,
      network_group: network_group.th,
      report: report.th,
      pm_cal: pm_cal.th,
      repair: repair.th,
      popup: popup.th,
    } 
  },
  missingWarn: false,
});

export function useLocales(app: App<Element>) {
  app.use(i18n); 
}
