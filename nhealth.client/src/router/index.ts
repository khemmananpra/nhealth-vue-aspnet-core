import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { Constant } from "@/utils/constant";
import { routes as CommonRoutes } from "./common.routes";
import { routes as LessorRoutes } from "./lessor.routes";
import { routes as RenterRoutes } from "./renter.routes";
import { useUserStore } from "@/stores/user.store";
import Panel from "primevue/panel";

export const routes: Array<RouteRecordRaw> = [
  ...CommonRoutes,
  ...RenterRoutes,
  ...LessorRoutes,
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    meta: {noAuth: true},
    component: () => import("@/views/error404.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  // debugger;
  const toLogin = to.name === 'login';
  if (userStore.isAuthorize()) {
    if (toLogin) {
      next({ name: 'home' });
    } else {
      next();
    }
  } else {
    if (toLogin && typeof to.query?.redirect !== 'string') {
      let redirect: string = '';
      if (from.query.redirect) {
        redirect = from.query.redirect as string;
      } else  if (from.fullPath.startsWith("/lessor") || from.fullPath.startsWith("/renter")) {
        redirect = from.fullPath;
      }

      next({ name: 'login', query: { redirect: redirect } })
    } else if (to.meta?.require_auth) {
      next({ name: 'login', query: { redirect: to.fullPath } })
    } else  {
      next();
    }
  }

// UNCOMMENT WHEN IMPLEMENT LOGIN AUTHORIZE
  // let direct = localStorage.getItem(Constant.STORAGE_KEY_REDIRECT) || "/";
  // let pathDirect = to.fullPath;
  // direct = direct.includes("login") ? "/" : direct;
  // pathDirect = pathDirect.includes("login") ? "/" : pathDirect;
  // const storedKey = localStorage.getItem(Constant.STORAGE_KEY_TOKEN);
  // if (!!!storedKey && !to.meta["noAuth"]) {
  //   localStorage.setItem(Constant.STORAGE_KEY_REDIRECT, pathDirect);
  //   next("/login");
  // } else if (!!storedKey && to.path === "/login") {
  //   next(direct);
  // } else {
  //   localStorage.removeItem(Constant.STORAGE_KEY_REDIRECT);
  //   next();
  // }
});

export default router;
