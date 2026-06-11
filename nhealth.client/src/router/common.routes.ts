import { RouteRecordRaw } from "vue-router";
import emptyView from "@/views/empty.vue";

export const routes: RouteRecordRaw[] = [
  {
    path: "",
    name: "unauth-scope",
    component: () => import("@/components/layout/UnAuthLayout.vue"),
    redirect: { name: "home" },
    children: [
      {
        path: "/login",
        name: "login",
        meta: { noAuth: true },
        component: () => import("@/views/Login.vue"),
      },
      {
        path: "/register",
        name: "register",
        meta: { title: "Register", icon: "pi pi-at", hidden: true, noAuth: true },
        component: () => import("@/views/register/Registration/Register.vue"),
        redirect: { name: "register-hospital-account" },
        children: [
          {
            path: "hospital/account",
            name: "register-hospital-account",
            meta: { title: "Hospital Account", hidden: true, noAuth: true },
            component: () => import("@/views/register/Registration/Steps/HospitalAccount.vue"),
          },
          {
            path: "hospital/detail",
            name: "register-hospital-detail",
            meta: { title: "Hospital Detail", hidden: true, noAuth: true },
            component: () => import("@/views/register/Registration/Steps/HospitalDetail.vue"),
          },
        ],
      },
      {
        path: "/forgot",
        name: "forgot-password",
        component: () => import("@/views/ForgotPassword.vue"),
      },
      {
        path: "/user/forgot/:token",
        name: "replace-password",
        component: () => import("@/views/ReplacePassword.vue"),
      },
      {
        path: "/email/confirm/:token",
        name: "confirm",
        component: () => import("@/views/register/Registration/RegisterConfirm.vue"),
      },
      {
        path: "/home",
        name: "home",
        redirect: { name: "renter-home" },
        // component: () => import('@/views/Home.vue'),
      },
      {
        path: "profile",
        name: "profile-info",
        meta: { title: "N Smart Plus - Profile information", icon: "fa-regular fa-hospital", hidden: true },
        component: () => import("@/views/register/MyProfile/UserProfile.vue"),
      },
      {
        path: "address",
        name: "address-info",
        meta: { title: "N Smart Plus - Address", icon: "fa-solid fa-map-location-dot", hidden: true },
        component: () => import("@/views/register/MyAddress/Index.vue"),
      },
      {
        path: "address/:mode/:id?",
        name: "address-form",
        meta: { title: "Address - Add/Edit", hidden: true },
        component: () => import("@/views/register/MyAddress/Form.vue"),
      },
      {
        path: "hospital",
        name: "hospital-info",
        meta: { title: "NSmart Plus - Hospital information", icon: "fa-regular fa-hospital", hidden: true },
        component: () => import("@/views/register/MyHospital/ProfileInfo.vue"),
      },
      {
        path: "change-pass",
        name: "change-password",
        meta: { title: "NSmart Plus - Change Password", icon: "fa-regular fa-hospital", hidden: true },
        component: () => import("@/views/ChangePassword.vue"),
      },
      {
        path: "business-unit",
        name: "master-business-unit",
        meta: { title: "Business Master", hidden: true },
        component: () => import("@/views/master/BusinessUnit/Index.vue"),
      },
      {
        path: "business-unit/:mode/:id?",
        name: "master-business-unit-form",
        meta: { title: "Business Master - Add/Edit", hidden: true },
        component: () => import("@/views/master/BusinessUnit/Form.vue"),
      },
      {
        path: "/moreinfo/:uuid",
        name: "moreinfo",
        meta: { title: "More Information", hidden: true, noAuth: true },
        component: () => import("@/views/register/Registration/MoreInfo.vue"),
      },
    ],
  },
];

// import { RouteRecordRaw } from "vue-router";
// import emptyView from "@/views/empty.vue";

// export const routes: RouteRecordRaw[] = [
//   {
//     path: "",
//     name: "root",
//     component: () => import('@/components/layout/AuthLayout.vue'),
//     redirect: { name: "home" },
//     children: [
//       {
//         path: "/home",
//         name: "home",
//         meta: { title: "Dashboard", icon: "pi pi-home", hidden: true },
//         component: () => import('@/views/Home.vue'),
//       },
//       {
//         path: "/master",
//         name: "master",
//         meta: { title: "Master", icon: "pi pi-key" },
//         component: emptyView,
//         redirect: "/master/master-config",
//         children: [
//           {
//             path: "master-config",
//             name: "master-config",
//             meta: { title: "Configuration Master", icon: "pi pi-cog", hidden: true },
//             component: emptyView,
//             redirect: "/master/master-config/",
//             children: [
//               {
//                 path: "",
//                 name: "master-config-list",
//                 meta: { title: "Configuration Master", hidden: true },
//                 component: () => import("../views/master/Configuration/List.vue"),
//               },
//               {
//                 path: "add",
//                 name: "master-config-add",
//                 meta: { title: "Configuration Master / Add", hidden: true },
//                 component: () => import("../views/master/Configuration/Form.vue"),
//               },
//               {
//                 path: ":id",
//                 name: "master-config-edit",
//                 meta: { title: "Configuration Master / Edit", hidden: true },
//                 component: () => import("../views/master/Configuration/Form.vue"),
//               },
//             ],
//           },
//           {
//             path: "master-config-test",
//             name: "master-config-test",
//             meta: { title: "Configuration Master test", icon: "pi pi-cog", hidden: true },
//             component: () => import("../views/master/Configuration.vue"),
//           },
//           //Department
//           {
//             path: "master-department",
//             name: "master-department",
//             meta: { title: "Department Master", icon: "pi pi-cog" },
//             component: emptyView,
//             redirect: "/master/department",
//             children: [
//               {
//                 path: "",
//                 name: "master-department",
//                 meta: { title: "Department Master", hidden: true },
//                 component: () => import("../views/master/Department/List.vue"),
//               },
//               {
//                 path: "add",
//                 alias: "edit/:id",
//                 name: "master-department-add-edit",
//                 meta: { title: "Department Master - Add/Edit", hidden: true },
//                 component: () => import("../views/master/Department/Form.vue"),
//               },
//             ],
//           },
//           //building
//           {
//             path: "master-building",
//             name: "master-building",
//             meta: { title: "building Master", icon: "pi pi-building" },
//             component: emptyView,
//             redirect: "/master/building",
//             children: [
//               {
//                 path: "",
//                 name: "master-building",
//                 meta: { title: "building Master", hidden: true },
//                 component: () => import("../views/master/building/List.vue"),
//               },
//               {
//                 path: "add",
//                 alias: "edit/:id",
//                 name: "master-building-add-edit",
//                 meta: { title: "building Master - Add/Edit", hidden: true },
//                 component: () => import("../views/master/building/Form.vue"),
//               },
//             ],
//           },
//           //business-unit
//           {
//             path: "master-business-unit",
//             name: "master-business-unit",
//             meta: { title: "Business Unit Master", icon: "pi pi-tags", hidden: true },
//             component: emptyView,
//             redirect: "/master/business-unit",
//             children: [
//               {
//                 path: "",
//                 name: "master-business-unit",
//                 meta: { title: "Business Master", hidden: true },
//                 component: () => import("../views/master/BusinessUnit/List.vue"),
//               },
//               {
//                 path: "add",
//                 alias: "edit/:id",
//                 name: "master-business-unit-add-edit",
//                 meta: { title: "Business Master - Add/Edit", hidden: true },
//                 component: () => import("../views/master/BusinessUnit/Form.vue"),
//               },
//               {
//                 path: "detail",
//                 alias: "",
//                 name: "master-business-unit",
//                 meta: { title: "Business Master", hidden: true },
//                 component: () => import("../views/master/BusinessUnit/List.vue"),
//               },
//             ],
//           },
//         ],
//       },
//       {
//         path: "/report",
//         name: "report",
//         meta: { title: "Report", icon: "pi pi-file", hidden: true },
//         component: () => import("../views/Home.vue"),
//       },
//       {
//         path: "/register",
//         name: "register",
//         meta: { title: "Register", icon: "pi pi-at", hidden: true, noAuth: true },
//         component: () => import("../views/register/Registration/Register.vue"),
//         redirect: "/register/register-hospital",
//         children: [
//           {
//             path: "register-hospital",
//             name: "register",
//             meta: { title: "Hospital Register", icon: "pi pi-at" },
//             children: [
//               {
//                 path: "",
//                 name: "hospital-account",
//                 meta: { title: "Hospital Account", hidden: true, noAuth: true },
//                 component: () => import("../views/register/Registration/Steps/HospitalAccount.vue"),
//               },
//               {
//                 path: "detail",
//                 name: "hospital-detail",
//                 meta: { title: "Hospital Detail", hidden: true, noAuth: true },
//                 component: () => import("../views/register/Registration/Steps/HospitalDetail.vue"),
//               },
//             ],
//           },
//         ],
//       },
//       {
//         path: "/setting",
//         name: "setting",
//         meta: { title: "Setting", icon: "fa-solid fa-gears", hidden: true },
//         component: emptyView,
//         redirect: "/setting/profile-info",
//         children: [],
//       },
//       {
//         path: "/profile-info",
//         name: "profile",
//         meta: { title: "Profile Infomation", icon: "fa-solid fa-gears", hidden: true },
//         component: emptyView,
//         redirect: "/profile-info",
//         children: [
//           {
//             path: "",
//             name: "profile-info",
//             meta: { title: "EAM - Hospital infomation", icon: "fa-regular fa-hospital", hidden: true },
//             component: () => import("../views/register/ProfileInfo/ProfileInfo.vue"),
//           },
//           {
//             path: "change-pass",
//             name: "changePassword",
//             meta: { title: "EAM - Change Password", icon: "fa-regular fa-hospital", hidden: true },
//             component: () => import("../views/ChangePassword.vue"),
//           },
//         ],
//       },
//       {
//         path: "/asset/asset-manage",
//         name: "asset-manage",
//         meta: { title: "Assets", icon: "fa-solid fa-stethoscope" },
//         component: () => import("../views/asset/AssetManagement/AssetManagement.vue"),
//         redirect: "/asset/asset-manage/asset-list",
//         children: [
//           {
//             path: "asset-list",
//             name: "asset-list",
//             meta: { title: "EAM - Asset Management", icon: "fa-solid fa-suitcase-medical" },
//             component: () => import("../views/asset/AssetManagement/AssetItemsList.vue"),
//           },
//           {
//             path: "asset-detail",
//             name: "asset-detail",
//             meta: { title: "EAM - Asset Management", hidden: true },
//             component: () => import("../views/asset/AssetManagement/AssetItemsDetail.vue"),
//           },
//           {
//             path: "asset-add",
//             name: "asset-add",
//             meta: { title: "EAM - Create New Asset", hidden: true },
//             component: () => import("../views/asset/AssetManagement/AssetItemsCreate.vue"),
//           },
//           {
//             path: "asset-edit/:uuid",
//             name: "asset-edit",
//             meta: { title: "EAM - Create New Asset", hidden: true },
//             component: () => import("../views/asset/AssetManagement/AssetItemsUpdate.vue"),
//           },
//         ],
//       },
//       {
//         path: "/product/product-manage",
//         name: "product",
//         meta: { title: "Product", icon: "pi pi-images" },

//         // component: () => import("../views/product/ProductUpload/ProductUpload.vue"),
//         // redirect: "/product/product-manage/product-upload",
//         children: [
//           {
//             path: "product-upload",
//             name: "product-upload",
//             meta: { title: "EAM - Product Upload", icon: "pi pi-upload" },
//             component: () => import("../views/product/ProductUpload/ProductUpload.vue"),
//           },
//           {
//             path: "product-jobs",
//             name: "product-jobs",
//             meta: { title: "EAM - Jobs", icon: "pi pi-bolt" },
//             component: () => import("../views/product/Jobs/Jobs_list.vue"),
//           },
//           {
//             path: "product-action/add",
//             alias: "product-action/edit/:id",
//             name: "product-action-add-edit",
//             meta: { title: "EAM - Add/Edit Product", hidden: true },
//             component: () => import("../views/product/Form.vue"),
//           },
//           {
//             path: "product-list",
//             name: "product-list",
//             meta: { title: "EAM - Product", icon: "pi pi-briefcase" },
//             component: () => import("../views/product/List.vue"),
//           },
//         ],
//       },
//       {
//         path: "/catalog",
//         name: "catalog-list",
//         meta: { title: "Catalog", icon: "pi pi-images" },
//         // component: emptyView,
//         component: () => import("../views/catalog/Catalog.vue"),
//         // children: [
//         //   {
//         //     path: "/",
//         //     name: "catalog-list",
//         //     meta: { title: "List", icon: "pi pi-th-large" },
//         //     component: () => import("../views/catalog/Catalog.vue"),
//         //   },
//         //   {
//         //     path: "product/:uuid",
//         //     name: "product-detail",
//         //     meta: { title: "Product Detail", icon: "pi pi-bolt", hidden: true },
//         //     component: () => import("../views/catalog/ProductDetail.vue"),
//         //   },
//         // ],
//       },
//       {
//         path: "/catalog/product/:uuid",
//         name: "product-detail",
//         meta: { title: "Product Detail", hidden: true },
//         component: () => import("../views/catalog/ProductDetail.vue"),
//       },
//       {
//         path: "/cart",
//         name: "cart",
//         meta: { title: "Cart", hidden: true },
//         component: () => import("../views/cart/Index.vue"),
//       },
//       {
//         path: "/moreinfo/:uuid",
//         name: "moreinfo",
//         meta: { title: "More Information", hidden: true, noAuth: true },
//         component: () => import("../views/register/Registration/MoreInfo.vue"),
//       },
//     ],
//   },
// ]
