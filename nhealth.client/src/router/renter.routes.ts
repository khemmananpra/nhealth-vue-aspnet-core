import { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
  {
    path: "/marketplace",
    name: "renter-scope",
    component: () => import("@/components/layout/Renter/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "renter-home",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/renter/Home.vue"),
      },
      {
        path: "products",
        name: "product-list",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/renter/catalog/Index.vue"),
      },
      {
        path: "product/:uuid",
        name: "product-detail",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/renter/catalog/ProductDetail.vue"),
      },
      {
        path: "order/history",
        name: "renter-order-history",
        component: () => import("@/views/renter/order-history/Index.vue"),
      },
      {
        path: "order/return",
        name: "renter-return",
        component: () => import("@/views/renter/return/Index.vue"),
      },
      {
        path: "order-history/detail/:id",
        name: "renter-order-history-detail",
        component: () => import("@/views/renter/order-history/Detail.vue"),
      },
      {
        path: "order-return/detail/:id",
        name: "renter-order-return-detail",
        component: () => import("@/views/renter/return/Detail.vue"),
      },
      {
        path: "invoices",
        name: "renter-invoices",
        component: () => import("@/views/renter/invoices/Index.vue"),
      },
      {
        path: "cart",
        name: "cart",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/renter/cart/Index.vue"),
      },
      {
        path: "checkout",
        name: "checkout",
        meta: { hidden_sidebar: true },
        component: () => import("@/views/renter/cart/Checkout.vue"),
      },
    ],
  },
];
