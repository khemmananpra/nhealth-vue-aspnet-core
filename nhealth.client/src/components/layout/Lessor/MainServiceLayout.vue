<template> 
  <div class="nhealth-asset-service-layout">
    <div ref="headerRef" class="nhealth-asset-service-layout-header nhealth-sidebar-layout-header sticky" :key="routeKey">
      <LessorHeader /> 
    </div> 
    <div class="nhealth-asset-service-layout-content">
      <RouterView /> 
    </div>
    <div class="nhealth-asset-service-layout-footer">
      <NHealthFooter /> 
    </div>
  </div>
</template>

<script lang="ts">
import NHealthFooter from "@/components/layout/NHealthFooter.vue";
import { defineComponent } from "vue";
import LessorHeader from "@/components/layout/Lessor/LessorHeader.vue";  
import { random } from "@/utils";
export default defineComponent({
  name: "LessorMainServiceLayout",
  components: { NHealthFooter, LessorHeader },
  data() {
    return { 
      routeKey:random()
     }
  }
});
</script>

<style lang="scss">
.nhealth-asset-service-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  margin: 0;
  position: relative;
  .nhealth-asset-service-layout-content { flex: 1; }
}
// .lessor-sidebar {
//   // background: #f5f5f5;
//   background: #F0F9FF;

//   .p-panelmenu { 
//     .p-panelmenu-header {
//       &:not(.p-disabled):focus .p-panelmenu-header-content {
//         box-shadow: none;
//       }

//       .p-panelmenu-header-content {
//         background: inherit;
//         border: 0;
//       }

//       &[aria-expanded="false"] .p-submenu-icon {
//         &:before {
//           font-family: "Font Awesome 5 Free", serif;
//           font-weight: 900;
//           content: '\f078';
//         }
//       }

//       &[aria-expanded="true"] .p-submenu-icon {
//         &:before {
//           font-family: "Font Awesome 5 Free", serif;
//           font-weight: 900;
//           content: '\f077';
//         }
//       }
//     }

//     .p-panelmenu-content {
//       border: 0;
//       background: #f5f5f5;
//       color: #86a7cc;
//     }

//   }

//   .p-panelmenu .p-panelmenu-content .p-menuitem > .p-menuitem-content .p-menuitem-link {
//     padding: 0.75rem 40px;
//   }
// }

// .lessor-sidebar .p-menuitem-text,
// .lessor-sidebar .material-symbols-outlined,
// a.router-link-exact-active.nhealth-menu-link {
//   color: #1659A280 !important;
// }
</style>